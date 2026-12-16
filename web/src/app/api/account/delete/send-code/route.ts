import { NextRequest, NextResponse } from "next/server";
import { getUserByEmail } from "@/lib/auth-store";
import { getEmailConfig } from "@/lib/email";
import {
  getAuthPrereqs,
  getSessionUser,
  issueOtpCode,
  jsonError,
  rateLimit,
  serviceUnavailable,
} from "@/lib/auth-routes";

// POST /api/account/delete/send-code — email an account-deletion
// code to the signed-in user's address. Session required, so a code
// can never be requested for someone else's account.
export const dynamic = "force-dynamic";

function maskEmail(email: string): string {
  const [local, domain] = email.split("@");
  if (!domain || !local) return "•••";
  const shown = local.length <= 2 ? local.slice(0, 1) : local.slice(0, 2);
  return `${shown}•••@${domain}`;
}

export async function POST(req: NextRequest) {
  const limited = await rateLimit(req, "account-delete-send-code", 10, 60_000, {
    failClosed: true,
  });
  if (limited) return limited;

  const prereqs = getAuthPrereqs(req);
  if (!prereqs) return serviceUnavailable("account-delete-send-code");
  if (!getEmailConfig()) return serviceUnavailable("account-delete-send-code");

  const sessionUser = await getSessionUser(req, prereqs.secret);
  if (!sessionUser) {
    return jsonError("Sign in again to delete your account.", 401);
  }
  const user = await getUserByEmail(sessionUser.email);
  if (!user || !user.email_verified) {
    return jsonError("Sign in again to delete your account.", 401);
  }

  const result = await issueOtpCode(sessionUser.email, "delete-account");
  if (!result.ok) {
    if (result.reason === "cooldown" || result.reason === "hourly_cap") {
      return NextResponse.json(
        {
          error:
            result.reason === "cooldown"
              ? "Please wait a moment before requesting another code."
              : "Too many codes sent to this email. Please try again later.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(result.retryAfterSeconds ?? 60),
          },
        }
      );
    }
    if (result.reason === "not_configured") {
      return serviceUnavailable("account-delete-send-code");
    }
    return jsonError("Could not send the email. Please try again.", 502);
  }
  return NextResponse.json({ sent: true, email: maskEmail(sessionUser.email) });
}
