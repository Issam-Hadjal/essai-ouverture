// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import type { Database } from "@/lib/db";
import { testDb } from "@/lib/test-db";
import { GET } from "./route";

// The route on a PGlite database instead of the project's; connection() needs a request,
// which a test does not have. Vitest hoists these mocks above the imports.
const state = vi.hoisted(() => ({ base: undefined as Database | undefined }));
vi.mock("@/lib/db", () => ({ db: () => state.base }));
vi.mock("next/server", () => ({ connection: async () => {} }));

function call(authorization?: string) {
  const headers = authorization ? { authorization } : undefined;
  return GET(new Request("http://localhost:3000/api/cron/purge", { headers }));
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("GET /api/cron/purge", () => {
  it("runs nothing without CRON_SECRET", async () => {
    vi.stubEnv("CRON_SECRET", "");
    const response = await call("Bearer ");
    expect(response.status).toBe(500);
  });

  it("refuses a call without the secret", async () => {
    vi.stubEnv("CRON_SECRET", "secret-de-test-de-la-purge-0123456789");
    expect((await call()).status).toBe(401);
    expect((await call("Bearer autre-chose")).status).toBe(401);
  });

  it("purges when Vercel calls with the secret", async () => {
    vi.stubEnv("CRON_SECRET", "secret-de-test-de-la-purge-0123456789");
    state.base = await testDb();
    const response = await call("Bearer secret-de-test-de-la-purge-0123456789");
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ counters: 0, sessions: 0, links: 0 });
  });
});
