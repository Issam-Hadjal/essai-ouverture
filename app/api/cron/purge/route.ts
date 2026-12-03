import { connection } from "next/server";
import { db } from "@/lib/db";
import { cronAuthorized, purge } from "@/lib/purge";

// The nightly purge of the accounts (lib/purge.ts). Vercel calls this route once a day
// (vercel.json, crons) with the project's CRON_SECRET; any other call is refused, and
// without CRON_SECRET nothing runs.
export async function GET(request: Request) {
  await connection();
  const secret = process.env.CRON_SECRET;
  if (!secret) return Response.json({ error: "CRON_SECRET is missing" }, { status: 500 });
  if (!cronAuthorized(request.headers.get("authorization"), secret)) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }
  return Response.json(await purge(db(), new Date()));
}
