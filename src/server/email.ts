/**
 * Send email (contact form, subscriber welcome sequence, newsletters,
 * password resets) through an SMTP server.
 *
 * Settings come from environment variables (set them in Railway):
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS  - outgoing mail server login
 *   MAIL_FROM       - sender address (defaults to SMTP_USER)
 *   MAIL_FROM_NAME  - default sender display name
 *
 * Until these are set, sendEmail throws "email not configured" and callers
 * report the failure instead of pretending the message was sent.
 */
import nodemailer, { type Transporter } from "nodemailer";

export type EmailAttachment = {
	/** File name presented to the recipient. Must not contain CR, LF, quote, or backslash. */
	filename: string;
	/**
	 * Attachment bytes. Always pass raw bytes — the helper base64-encodes
	 * for the wire. For text content (e.g. an .ics calendar invite),
	 * encode the string yourself: `Buffer.from(text, 'utf-8')`.
	 */
	content: Buffer | Uint8Array;
	/** MIME type. Defaults to application/octet-stream when omitted. */
	contentType?: string;
};

export type SendEmailInput = {
	/** Recipient address(es). At least one required. */
	to: string | string[];
	/** Carbon-copy recipient(s). */
	cc?: string | string[];
	/** Blind-carbon-copy recipient(s). Never appears in headers. */
	bcc?: string | string[];
	/** Subject line. Required. */
	subject: string;
	/** Plain-text body. At least one of text or html is required. */
	text?: string;
	/** HTML body. At least one of text or html is required. */
	html?: string;
	/** Reply-To header. Use this to direct replies elsewhere. */
	replyTo?: string;
	/**
	 * Sender address. Omit to use the app's canonical sender — the gateway
	 * picks the right value based on attached domains. Only set this when
	 * a specific local-part on a verified domain is required; the gateway
	 * rejects unverified senders with a 400.
	 */
	from?: string;
	/**
	 * Display name shown in the recipient's inbox (e.g. "Acme Bakery").
	 * Combined with the resolved sender address to produce an RFC 5322
	 * From header like: "Acme Bakery" <sender@domain>.
	 */
	fromName?: string;
	/**
	 * When true, if From and any recipient share the same domain, the gateway
	 * rewrites From to the platform default sender (e.g. <appId>@airoapp.ai).
	 * Use when same-domain emails are being quarantined by inbound filters.
	 */
	sameDomainFallback?: boolean;
	/** Up to 10 attachments, each ≤ 2 MB decoded. */
	attachments?: EmailAttachment[];
};

export type SendEmailResult = {
	/** Opaque id minted by the gateway. Logged on the gateway for correlation. */
	messageId: string;
};

type GatewayPayload = {
	to: string[];
	cc?: string[];
	bcc?: string[];
	subject: string;
	text?: string;
	html?: string;
	replyTo?: string;
	from?: string;
	fromName?: string;
	sameDomainFallback?: boolean;
	attachments?: { filename: string; content: string; contentType?: string }[];
};

export async function sendEmail(input: SendEmailInput): Promise<SendEmailResult> {
	const mailer = getTransporter();
	if (!mailer) {
		throw new Error("email not configured: set SMTP_HOST, SMTP_PORT, SMTP_USER and SMTP_PASS");
	}
	const payload = buildPayload(input);
	const address = payload.from || process.env.MAIL_FROM || process.env.SMTP_USER || "";
	const name = payload.fromName || process.env.MAIL_FROM_NAME || "";
	try {
		const info = await mailer.sendMail({
			from: name ? { name, address } : address,
			to: payload.to,
			cc: payload.cc,
			bcc: payload.bcc,
			subject: payload.subject,
			text: payload.text,
			html: payload.html,
			replyTo: payload.replyTo,
			attachments: input.attachments?.map((a) => ({
				filename: a.filename,
				content: Buffer.from(a.content),
				contentType: a.contentType,
			})),
		});
		return { messageId: info.messageId };
	} catch (err) {
		throw new Error(`email send failed: ${describeError(err)}`);
	}
}

/** True when outgoing mail settings are present. */
export function isEmailConfigured(): boolean {
	return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

let transporter: Transporter | null = null;

function getTransporter(): Transporter | null {
	if (transporter) return transporter;
	if (!isEmailConfigured()) return null;
	const port = Number(process.env.SMTP_PORT || 465);
	transporter = nodemailer.createTransport({
		host: process.env.SMTP_HOST,
		port,
		secure: port === 465,
		auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
	});
	return transporter;
}

function buildPayload(input: SendEmailInput): GatewayPayload {
	const payload: GatewayPayload = {
		to: toArray(input.to),
		subject: input.subject,
	};
	const cc = toArray(input.cc);
	if (cc.length > 0) payload.cc = cc;
	const bcc = toArray(input.bcc);
	if (bcc.length > 0) payload.bcc = bcc;
	if (input.text) payload.text = input.text;
	if (input.html) payload.html = input.html;
	if (input.replyTo) payload.replyTo = input.replyTo;
	if (input.from) payload.from = input.from;
	if (input.fromName) payload.fromName = input.fromName;
	if (input.sameDomainFallback) payload.sameDomainFallback = true;
	return payload;
}

function toArray(value: string | string[] | undefined): string[] {
	if (value === undefined) return [];
	return Array.isArray(value) ? value : [value];
}

function describeError(err: unknown): string {
	return err instanceof Error ? err.message : String(err);
}
