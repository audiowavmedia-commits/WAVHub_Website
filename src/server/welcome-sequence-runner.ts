/**
 * Welcome sequence runner
 * ────────────────────────────────────────────────────────────────────────────
 * Polls the database every hour and sends the next drip email to any
 * subscriber who is due for it.
 *
 * Sequence:
 *   Step 0 → Step 1 (Day 3):  sent ≥ 3 days after subscribedAt
 *   Step 1 → Step 2 (Day 7):  sent ≥ 7 days after subscribedAt
 *
 * The column `welcome_sequence_step` tracks progress per subscriber.
 * Unsubscribed (active = false) subscribers are skipped automatically.
 */

import { db } from '@/server/db/client';
import { subscribers } from '@/server/db/schema';
import { and, eq, lte } from 'drizzle-orm';
import { isEmailConfigured, sendEmail } from '@/server/email';
import {
  buildDay3Html,
  buildDay3Subject,
  buildDay7Html,
  buildDay7Subject,
} from '@/server/welcome-sequence-templates';

const SITE_URL = 'https://wavhub.global';
const POLL_INTERVAL_MS = 60 * 60 * 1000; // 1 hour

// ── Helpers ──────────────────────────────────────────────────────────────────
function daysAgo(days: number): Date {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d;
}

function unsubUrl(token: string | null): string {
  if (!token) return `${SITE_URL}/unsubscribe`;
  return `${SITE_URL}/unsubscribe?token=${encodeURIComponent(token)}`;
}

// ── Core runner ──────────────────────────────────────────────────────────────
async function runSequenceStep(): Promise<void> {
  // No outgoing mail settings yet: leave every subscriber's progress untouched.
  if (!isEmailConfigured()) return;
  const now = new Date();

  // ── Step 0 → 1: Day-3 email ─────────────────────────────────────────────
  const day3Threshold = daysAgo(3);
  const day3Due = await db
    .select()
    .from(subscribers)
    .where(
      and(
        eq(subscribers.active, true),
        eq(subscribers.welcomeSequenceStep, 0),
        lte(subscribers.subscribedAt, day3Threshold),
      ),
    );

  for (const sub of day3Due) {
    try {
      await sendEmail({
        to: sub.email,
        subject: buildDay3Subject(),
        html: buildDay3Html({
          name: sub.name,
          email: sub.email,
          unsubscribeUrl: unsubUrl(sub.unsubscribeToken ?? null),
          siteUrl: SITE_URL,
        }),
        fromName: 'WAVHub Insights',
      });

      await db
        .update(subscribers)
        .set({ welcomeSequenceStep: 1 })
        .where(eq(subscribers.id, sub.id));

      console.log('welcome-sequence.day3.sent', { email: sub.email, subscriberId: sub.id });
    } catch (err) {
      console.error('welcome-sequence.day3.error', {
        email: sub.email,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  // ── Step 1 → 2: Day-7 email ─────────────────────────────────────────────
  const day7Threshold = daysAgo(7);
  const day7Due = await db
    .select()
    .from(subscribers)
    .where(
      and(
        eq(subscribers.active, true),
        eq(subscribers.welcomeSequenceStep, 1),
        lte(subscribers.subscribedAt, day7Threshold),
      ),
    );

  for (const sub of day7Due) {
    try {
      await sendEmail({
        to: sub.email,
        subject: buildDay7Subject(),
        html: buildDay7Html({
          name: sub.name,
          email: sub.email,
          unsubscribeUrl: unsubUrl(sub.unsubscribeToken ?? null),
          siteUrl: SITE_URL,
        }),
        fromName: 'WAVHub Insights',
      });

      await db
        .update(subscribers)
        .set({ welcomeSequenceStep: 2 })
        .where(eq(subscribers.id, sub.id));

      console.log('welcome-sequence.day7.sent', { email: sub.email, subscriberId: sub.id });
    } catch (err) {
      console.error('welcome-sequence.day7.error', {
        email: sub.email,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  if (day3Due.length > 0 || day7Due.length > 0) {
    console.log('welcome-sequence.poll.done', {
      day3Sent: day3Due.length,
      day7Sent: day7Due.length,
      checkedAt: now.toISOString(),
    });
  }
}

// ── Public API ────────────────────────────────────────────────────────────────
let _timer: ReturnType<typeof setInterval> | null = null;

/**
 * Start the welcome sequence poller.
 * Safe to call multiple times — only one interval will run.
 */
export function startWelcomeSequence(): void {
  if (_timer !== null) return;

  // Run once immediately at startup (catches any backlog from a restart),
  // then on the regular interval.
  runSequenceStep().catch((err) => {
    console.error('welcome-sequence.startup-run.error', {
      error: err instanceof Error ? err.message : String(err),
    });
  });

  _timer = setInterval(() => {
    runSequenceStep().catch((err) => {
      console.error('welcome-sequence.poll.error', {
        error: err instanceof Error ? err.message : String(err),
      });
    });
  }, POLL_INTERVAL_MS);

  // Don't keep the Node process alive solely for this timer
  if (_timer.unref) _timer.unref();

  console.log('welcome-sequence.started', { pollIntervalMs: POLL_INTERVAL_MS });
}

export function stopWelcomeSequence(): void {
  if (_timer !== null) {
    clearInterval(_timer);
    _timer = null;
  }
}
