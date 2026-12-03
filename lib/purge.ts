import { timingSafeEqual } from "node:crypto";
import { lt } from "drizzle-orm";
import type { Database } from "./db";
import { rateLimit, session, verification } from "./schema";

// What the accounts no longer need, erased every night (app/api/cron/purge/route.ts,
// called by Vercel, vercel.json): the counters of the rate limit unused for a day, the
// expired sessions and the expired links. Better Auth never erases them itself. /privacy
// says how long the site keeps them: a change here changes it too.
export const COUNTERS_KEPT_MS = 24 * 60 * 60 * 1000;

export type Purged = { counters: number; sessions: number; links: number };

export async function purge(base: Database, now: Date): Promise<Purged> {
  const counters = await base
    .delete(rateLimit)
    .where(lt(rateLimit.lastRequest, now.getTime() - COUNTERS_KEPT_MS))
    .returning({ id: rateLimit.id });
  const sessions = await base.delete(session).where(lt(session.expiresAt, now)).returning({ id: session.id });
  const links = await base
    .delete(verification)
    .where(lt(verification.expiresAt, now))
    .returning({ id: verification.id });
  return { counters: counters.length, sessions: sessions.length, links: links.length };
}

// Whether a request carries the secret Vercel sends to the project's cron jobs
// (Authorization: Bearer <CRON_SECRET>), compared in constant time. Without a secret,
// nothing is authorized.
export function cronAuthorized(authorization: string | null, secret: string | undefined): boolean {
  if (!secret || !authorization) return false;
  const given = Buffer.from(authorization);
  const expected = Buffer.from(`Bearer ${secret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}
