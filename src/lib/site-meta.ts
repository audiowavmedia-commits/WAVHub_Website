/**
 * Agent-authored business identity for /llms.txt (RUBICON-365).
 *
 * The homepage Organization/WebSite JSON-LD that the develop agent writes
 * (RUBICON-343) lives inline in React markup and is NOT readable by the
 * server at request time, so the /llms.txt handler reads name + summary from
 * here instead. The develop agent seeds these at site creation; empty values
 * are the "unseeded / thin site" signal that the handler falls back on.
 */
export interface SiteMeta {
	/** Business name — rendered as the llms.txt H1. */
	name: string;
	/** One-line business summary — rendered as the llms.txt blockquote. */
	summary: string;
}

export const siteMeta: SiteMeta = {
	name: "WAVHub",
	summary: "WAVHub is a programmatic audio advertising platform that delivers data-driven, location-specific audio campaigns across retail pharmacies, transit hubs, and in-store networks. We provide media agencies and brand advertisers with structured, measurable access to physical environments as a programmatic audio channel. Our infrastructure includes the WAVNetwork AOS™ platform, WAVCom audio content management, and WAVTPAS third-party ad serving. WAVFlow6 powers in-store audio scheduling and zoning across multiple locations.",
};
