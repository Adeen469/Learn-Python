import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { decideOtp } from "@/lib/auth-email";
import {
  bumpOtpAttempts,
  consumeOtp,
  deleteAccountData,
  getLatestOtp,
} from "@/lib/auth-store";
import {
  clearSessionCookies,
  getAuthPrereqs,
  getSessionUser,
  jsonError,
  rateLimit,
  readJsonBody,
  serviceUnavailable,
} from "@/lib/auth-routes";

// POST /api/account/delete { code } — permanently delete the
// signed-in account and all its data (DPDP/GDPR erasure). Step-up:
// the 6-digit code emailed by /api/account/delete/send-code,
// checked exactly like the delete-repo code — wrong guesses bump
// attempts, a right code is consumed atomically before deleting,
// and every failure answers the same generic 400.
export const dynamic = "force-dynamic";

const GENERIC_CODE_ERROR = "The code is incorrect or has expired.";

const deleteAccountSchema = z.object({
  code: z.string().min(1).max(10),
});

export async function POST(req: NextRequest) {
  const limited = await rateLimit(req, "account-delete", 10, 60_000, {
    failClosed: true,
  });
  if (limited) return limited;

  const prereqs = getAuthPrereqs(req);
  if (!prereqs) return serviceUnavailable("account-delete");

  const sessionUser = await getSessionUser(req, prereqs.secret);
  if (!sessionUser) {
    return jsonError("Sign in again to delete your account.", 401);
  }

  const body = await readJsonBody(req);
  const parsed = deleteAccountSchema.safeParse(body ?? {});
  if (!parsed.success) {
    return NextResponse.json({ error: GENERIC_CODE_ERROR }, { status: 400 });
  }

  const row = await getLatestOtp(sessionUser.email, "delete-account");
  if (!row) {
    return NextResponse.json({ error: GENERIC_CODE_ERROR }, { status: 400 });
  }
  const decision = decideOtp(
    {
      codeHash: row.code_hash,
      expiresAtMs: new Date(row.expires_at).getTime(),
      attempts: row.attempts,
      consumedAtMs: row.consumed_at
        ? new Date(row.consumed_at).getTime()
        : null,
    },
    parsed.data.code,
    Date.now()
  );
  if (!decision.ok) {
    if (decision.reason === "invalid") await bumpOtpAttempts(row.id);
    return NextResponse.json({ error: GENERIC_CODE_ERROR }, { status: 400 });
  }
  if (!(await consumeOtp(row.id))) {
    return NextResponse.json({ error: GENERIC_CODE_ERROR }, { status: 400 });
  }

  const deleted = await deleteAccountData(sessionUser.email);
  if (!deleted) return serviceUnavailable("account-delete");

  const res = NextResponse.json({ success: true });
  clearSessionCookies(res, prereqs.isSecure);
  return res;
}
