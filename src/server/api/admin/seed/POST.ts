/**
 * One-time admin seeding endpoint.
 * Creates the admin user from ADMIN_EMAIL + ADMIN_PASSWORD secrets,
 * then sets is_admin = true on that user row.
 * Safe to call multiple times — idempotent.
 */
import type { Request, Response } from 'express';
import { getAuth } from '@/lib/auth/auth';
import { getSecret } from '#airo/secrets';
import { db } from '@/server/db/client';
import { user, account } from '@/server/db/schema';
import { eq, and } from 'drizzle-orm';

export default async function handler(_req: Request, res: Response) {
  try {
    const email = String(getSecret('ADMIN_EMAIL') ?? '');
    const password = String(getSecret('ADMIN_PASSWORD') ?? '');

    if (!email || !password) {
      return res.status(500).json({ error: 'ADMIN_EMAIL or ADMIN_PASSWORD not set' });
    }

    const auth = getAuth();

    // Check if admin already exists
    const existing = await db.select().from(user).where(eq(user.email, email)).limit(1);

    if (existing.length === 0) {
      // Create the user via BetterAuth
      await auth.api.signUpEmail({
        body: { email, password, name: 'WAVHub Admin' },
      });
    } else {
      // User exists — update the password hash in the account table
      const ctx = await auth.$context;
      const hashed = await ctx.password.hash(password);
      await db
        .update(account)
        .set({ password: hashed })
        .where(
          and(
            eq(account.userId, existing[0].id),
            eq(account.providerId, 'credential')
          )
        );
    }

    // Ensure isAdmin flag is set
    await db.update(user).set({ isAdmin: true }).where(eq(user.email, email));

    res.json({ success: true, message: 'Admin user ready' });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('admin.seed.error', msg);
    res.status(500).json({ error: msg });
  }
}
