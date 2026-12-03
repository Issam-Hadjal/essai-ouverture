// @vitest-environment node
import { describe, expect, it } from "vitest";
import { COUNTERS_KEPT_MS, cronAuthorized, purge } from "./purge";
import { rateLimit, session, user, verification } from "./schema";
import { testDb } from "./test-db";

const NOW = new Date("2026-12-03T03:00:00Z");
const HOUR = 60 * 60 * 1000;

async function seeded() {
  const base = await testDb();
  await base.insert(user).values({ id: "u1", name: "Ada", email: "ada@example.com", emailVerified: true });
  await base.insert(rateLimit).values([
    { id: "r-old", key: "203.0.113.7/sign-in/email", count: 3, lastRequest: NOW.getTime() - COUNTERS_KEPT_MS - HOUR },
    { id: "r-new", key: "203.0.113.8/sign-in/email", count: 1, lastRequest: NOW.getTime() - HOUR },
  ]);
  await base.insert(session).values([
    { id: "s-old", token: "t-old", userId: "u1", expiresAt: new Date(NOW.getTime() - HOUR) },
    { id: "s-new", token: "t-new", userId: "u1", expiresAt: new Date(NOW.getTime() + HOUR) },
  ]);
  await base.insert(verification).values([
    { id: "v-old", identifier: "ada@example.com", value: "a", expiresAt: new Date(NOW.getTime() - HOUR) },
    { id: "v-new", identifier: "ada@example.com", value: "b", expiresAt: new Date(NOW.getTime() + HOUR) },
  ]);
  return base;
}

describe("purge", () => {
  it("erases the counters unused for a day, the expired sessions and links, and nothing else", async () => {
    const base = await seeded();
    expect(await purge(base, NOW)).toEqual({ counters: 1, sessions: 1, links: 1 });
    expect((await base.select().from(rateLimit)).map((r) => r.id)).toEqual(["r-new"]);
    expect((await base.select().from(session)).map((s) => s.id)).toEqual(["s-new"]);
    expect((await base.select().from(verification)).map((v) => v.id)).toEqual(["v-new"]);
    expect(await base.select().from(user)).toHaveLength(1);
  });

  it("finds nothing more to erase the second time", async () => {
    const base = await seeded();
    await purge(base, NOW);
    expect(await purge(base, NOW)).toEqual({ counters: 0, sessions: 0, links: 0 });
  });
});

describe("cronAuthorized", () => {
  it("accepts only the bearer of the secret", () => {
    expect(cronAuthorized("Bearer un-secret-assez-long", "un-secret-assez-long")).toBe(true);
    expect(cronAuthorized("Bearer un-autre-secret", "un-secret-assez-long")).toBe(false);
    expect(cronAuthorized("un-secret-assez-long", "un-secret-assez-long")).toBe(false);
    expect(cronAuthorized(null, "un-secret-assez-long")).toBe(false);
  });

  it("authorizes nothing without a secret", () => {
    expect(cronAuthorized("Bearer ", "")).toBe(false);
    expect(cronAuthorized("Bearer undefined", undefined)).toBe(false);
  });
});
