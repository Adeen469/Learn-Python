import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createUserRepo, listUserRepos, mapGithubError, oversizedBodyResponse } from "@/lib/github";
import { logGithubTokenUse, resolveSessionGithubToken } from "@/lib/github-token";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { checkUserLimit, rateLimitedResponse, readBoundedJson, validateBody } from "@/lib/api-handler";

const RATE_LIMITED_RESPONSE = rateLimitedResponse;

// Reads (list) and writes (create) get separate buckets, so
// browsing repos cannot starve creating one — and writes get a
// per-user bucket too, so one user behind a shared NAT cannot
// starve another. Writes are fail-closed (a Redis blip answers
// 503 instead of letting one client get N× the limit across
// instances); reads stay fail-open, so a Redis blip cannot break
// opening a repo in the editor.
async function rateLimited(req: NextRequest, bucket: string, failClosed = false) {
  let limit;
  try {
    limit = await checkRateLimit(`${bucket}:${getClientIp(req)}`, 30, 60_000, Date.now(), { failClosed });
  } catch {
    return NextResponse.json(
      { error: "GitHub is temporarily unavailable." },
      { status: 503 }
    );
  }
  return limit.allowed ? null : RATE_LIMITED_RESPONSE(limit.retryAfterSeconds);
}

const createRepoSchema = z.object({
  name: z.string().min(1).max(100).regex(/^[a-zA-Z0-9_.-]+$/),
  description: z.string().max(350).optional(),
  isPrivate: z.boolean().optional(),
  autoInit: z.boolean().optional(),
  gitignoreTemplate: z.string().max(100).optional(),
  licenseTemplate: z.string().max(100).optional(),
});

const CREATE_BODY_MAX_BYTES = 256 * 1024;

export async function GET(req: NextRequest) {
  const blocked = await rateLimited(req, "github-read");
  if (blocked) return blocked;
  // The token lives on the server (migration 006) — the browser
  // never sends or sees it. No session or no stored token answers
  // 401/404 here instead of a GitHub call.
  const resolved = await resolveSessionGithubToken(req);
  if ("response" in resolved) return resolved.response;
  const { token, email } = resolved;

  // Per-user bucket alongside the per-IP one, so one user behind
  // a shared NAT cannot starve another user's repo browsing.
  const userBlocked = await checkUserLimit(email, "github-read", 30, 60_000);
  if (userBlocked) return userBlocked;

  try {
    const repos = await listUserRepos(token);
    return NextResponse.json({ repos });
  } catch (err: unknown) {
    const mapped = mapGithubError(err);
    return NextResponse.json({ error: mapped.message }, { status: mapped.status });
  }
}

export async function POST(req: NextRequest) {
  const blocked = await rateLimited(req, "github-write", true);
  if (blocked) return blocked;
  const tooLarge = oversizedBodyResponse(req, CREATE_BODY_MAX_BYTES);
  if (tooLarge) return tooLarge;
  const resolved = await resolveSessionGithubToken(req);
  if ("response" in resolved) return resolved.response;
  const { token, email } = resolved;

  const userBlocked = await checkUserLimit(email, "github-write", 30, 60_000);
  if (userBlocked) return userBlocked;

  try {
    const bodyRes = await readBoundedJson(req, CREATE_BODY_MAX_BYTES);
    if (!bodyRes.ok) return bodyRes.response;
    const parsed = validateBody(bodyRes.body, createRepoSchema, "Invalid repository parameters");
    if (!parsed.ok) return parsed.response;

    const repo = await createUserRepo(token, parsed.data);
    void logGithubTokenUse(email, "repo_created", repo.full_name, getClientIp(req));
    return NextResponse.json({ repo }, { status: 201 });
  } catch (err: unknown) {
    const mapped = mapGithubError(err);
    return NextResponse.json({ error: mapped.message }, { status: mapped.status });
  }
}
