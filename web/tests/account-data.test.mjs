// Legal/DPDP surface + monitoring wiring (audit fixes #2/#3).
// Static checks in the repo's test style.
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const web = join(dirname(fileURLToPath(import.meta.url)), "..");
const repo = join(web, "..");
const read = (p) => readFileSync(join(web, p), "utf8");

test("privacy + terms pages exist with grievance contact", () => {
  for (const page of ["src/app/privacy/page.tsx", "src/app/terms/page.tsx"]) {
    assert.ok(existsSync(join(web, page)), `${page} must exist`);
  }
  const legal = read("src/components/LegalPage.tsx");
  assert.ok(legal.includes("mr.adeen946@gmail.com"), "grievance email published");
  const privacy = read("src/app/privacy/page.tsx");
  assert.ok(privacy.includes("Digital Personal Data Protection"), "DPDP rights stated");
  assert.ok(privacy.includes("export your data"), "export right stated");
  assert.ok(privacy.includes("delete your account"), "erasure right stated");
  const sitemap = read("src/app/sitemap.ts");
  assert.ok(sitemap.includes("/privacy") && sitemap.includes("/terms"), "legal pages in sitemap");
  assert.ok(existsSync(join(web, "public/.well-known/security.txt")), "security.txt published");
});

test("account export is session-gated and never includes secrets", () => {
  const route = read("src/app/api/account/export/route.ts");
  assert.ok(route.includes("getSessionUser"), "export requires a session");
  assert.ok(route.includes("account-export"), "export is rate-limited");
  const store = read("src/lib/auth-store.ts");
  const exportFn = store.slice(store.indexOf("export async function exportAccountData"));
  assert.ok(!exportFn.includes("password_hash:"), "no password hash in export");
  assert.ok(!exportFn.includes("totp_secret_enc"), "no TOTP secret in export");
  assert.ok(exportFn.includes("saved_ai_providers"), "providers listed, keys not exported");
});

test("account deletion requires the emailed delete-account code", () => {
  const send = read("src/app/api/account/delete/send-code/route.ts");
  assert.ok(send.includes('issueOtpCode(sessionUser.email, "delete-account")'), "code is delete-account OTP");
  assert.ok(send.includes("getSessionUser"), "send-code requires a session");
  const route = read("src/app/api/account/delete/route.ts");
  assert.ok(route.includes('getLatestOtp(sessionUser.email, "delete-account")'), "code looked up by purpose");
  assert.ok(
    route.indexOf("consumeOtp") < route.indexOf("deleteAccountData"),
    "code consumed before deleting"
  );
  assert.ok(route.includes("clearSessionCookies"), "session cleared after deletion");
  const migration = readFileSync(
    join(web, "supabase/migrations/016_delete_account_otp_purpose.sql"),
    "utf8"
  );
  assert.ok(migration.includes("'delete-account'"), "migration 016 allows the purpose");
  const store = read("src/lib/auth-store.ts");
  for (const table of [
    "lp_user_progress",
    "lp_user_daily",
    "lp_byok_keys",
    "lp_github_tokens",
    "lp_auth_users",
  ]) {
    assert.ok(store.includes(`"${table}"`), `delete covers ${table}`);
  }
});

test("settings exposes export/delete + legal links", () => {
  const settings = read("src/app/settings/page.tsx");
  assert.ok(settings.includes("AccountDataSettings"), "privacy section mounted");
  const comp = read("src/components/AccountDataSettings.tsx");
  assert.ok(comp.includes("/api/account/export"), "export wired");
  assert.ok(comp.includes("/api/account/delete/send-code"), "delete code wired");
  assert.ok(comp.includes("/privacy") && comp.includes("/terms"), "legal links present");
});

test("monitoring is env-gated: Sentry + analytics, off without DSN", () => {
  for (const f of [
    "sentry.server.config.ts",
    "sentry.edge.config.ts",
    "src/instrumentation.ts",
    "src/instrumentation-client.ts",
    "src/app/global-error.tsx",
  ]) {
    assert.ok(existsSync(join(web, f)), `${f} must exist`);
  }
  const server = read("sentry.server.config.ts");
  assert.ok(server.includes("enabled: Boolean(process.env.SENTRY_DSN)"), "server Sentry gated on DSN");
  assert.ok(!server.includes("dataCollection"), "no PII collection opted in");
  const client = read("src/instrumentation-client.ts");
  assert.ok(client.includes("NEXT_PUBLIC_SENTRY_DSN"), "client Sentry gated on public DSN");
  const layout = read("src/app/layout.tsx");
  assert.ok(layout.includes("@vercel/analytics/next"), "cookieless analytics mounted");
  const config = read("next.config.ts");
  assert.ok(config.includes("withSentryConfig"), "build wrapped for Sentry");
  assert.ok(read("src/lib/csp.ts").includes("ingest.sentry.io"), "CSP allows Sentry ingest");
  assert.ok(existsSync(join(repo, ".env.example")), "env example exists");
});
