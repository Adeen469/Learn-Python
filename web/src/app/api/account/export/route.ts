import { NextRequest, NextResponse } from "next/server";
import { exportAccountData } from "@/lib/auth-store";
import {
  getAuthPrereqs,
  getSessionUser,
  jsonError,
  rateLimit,
  serviceUnavailable,
} from "@/lib/auth-routes";

// GET /api/account/export — download everything stored about the
// signed-in account as JSON (DPDP/GDPR access + portability).
// Secrets are never included: no password hash, TOTP secret, saved
// API keys or GitHub token.
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const limited = await rateLimit(req, "account-export", 10, 60_000, {
    failClosed: true,
  });
  if (limited) return limited;

  const prereqs = getAuthPrereqs(req);
  if (!prereqs) return serviceUnavailable("account-export");

  const sessionUser = await getSessionUser(req, prereqs.secret);
  if (!sessionUser) {
    return jsonError("Sign in again to export your data.", 401);
  }

  const data = await exportAccountData(sessionUser.email);
  if (!data) return serviceUnavailable("account-export");

  return new NextResponse(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": 'attachment; filename="learn-python-data.json"',
      "Cache-Control": "no-store",
    },
  });
}
