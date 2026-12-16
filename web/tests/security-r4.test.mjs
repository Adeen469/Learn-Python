import assert from "node:assert/strict";
import test from "node:test";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Round-4 hardening checks: SVG CSP, DOCX DOM sanitization, 2FA sv binding &
// atomic backup-code disable, email CRLF/HTML escaping, chunked body & AI/TTS
// response ceilings, per-request AI failure isolation, SQL search_path,
// container/CI supply-chain hardening, and dead-code/root cleanup.

const webRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = join(webRoot, "..");
const readWeb = (rel) => readFileSync(join(webRoot, rel), "utf8");
const readRepo = (rel) => readFileSync(join(repoRoot, rel), "utf8");

test("R4-XSS: repo-file isolates SVG and binary downloads with sandbox CSP", () => {
  const src = readWeb("src/app/api/github/repo-file/route.ts");
  assert.ok(src.includes('"Content-Security-Policy": csp'), "binary responses must send CSP");
  assert.ok(src.includes("image/svg+xml"), "SVG branch must exist");
  assert.ok(src.includes("default-src 'none'; style-src 'unsafe-inline'; sandbox"), "SVG must run sandboxed");
  assert.ok(src.includes('"default-src \'none\'; sandbox"'), "unknown binaries must run sandboxed");
});

test("R4-XSS: WordViewer renders docx without dangerouslySetInnerHTML and allowlists tags/schemes", () => {
  const src = readWeb("src/app/editor/components/FileViewer.tsx");
  assert.ok(!src.includes("dangerouslySetInnerHTML"), "WordViewer must never use dangerouslySetInnerHTML");
  assert.ok(src.includes("mountSanitizedDocxHtml"), "WordViewer must build sanitized DOM nodes");
  assert.ok(src.includes("DOCX_DROP_SUBTREE_TAGS"), "WordViewer must drop script/style/iframe/svg subtrees");
  assert.ok(src.includes("SAFE_RASTER_DATA_IMAGE_RE"), "WordViewer must block SVG/HTML data URLs");
  assert.ok(src.includes('rel", "noopener noreferrer"'), "links must include noopener noreferrer");

  // Runtime check matching safeDocxHref / safeDocxImgSrc rules
  const safeHref = (raw) => {
    const t = raw.trim();
    if (!t) return null;
    if (t.startsWith("#")) return t;
    try {
      const u = new URL(t);
      return u.protocol === "https:" || u.protocol === "http:" || u.protocol === "mailto:" ? u.href : null;
    } catch {
      return null;
    }
  };
  assert.equal(safeHref("javascript:alert(1)"), null);
  assert.equal(safeHref("data:text/html,<script>"), null);
  assert.equal(safeHref("vbscript:msgbox(1)"), null);
  assert.equal(safeHref("https://python.org/"), "https://python.org/");
  assert.equal(safeHref("#section"), "#section");
});

test("R4-PATH: isValidGithubPath blocks backslashes, NUL bytes, and Windows drives", () => {
  const lib = readWeb("src/lib/github.ts");
  assert.ok(lib.includes('!value.includes("\\\\")'), "rejects backslashes");
  assert.ok(lib.includes('!value.includes("\\0")'), "rejects NUL bytes");
  assert.ok(lib.includes("/^[A-Za-z]:/.test(value)"), "rejects Windows drive prefixes");
  for (const rel of [
    "src/app/api/github/commit/route.ts",
    "src/app/api/github/batch-commit/route.ts",
  ]) {
    assert.ok(readWeb(rel).includes(".refine(isValidGithubPath"), `${rel} reuses isValidGithubPath`);
  }
});

test("R4-AUTH: 2FA step-up cookie binds session_version and enforces per-email / atomic claims", () => {
  const routes = readWeb("src/lib/auth-routes.ts");
  assert.ok(routes.includes("sv?: number"), "pending 2FA cookie carries optional sv");
  for (const caller of [
    "src/app/api/auth/email/signin/route.ts",
    "src/app/api/auth/email/verify-otp/route.ts",
    "src/app/api/auth/callback/google/route.ts",
    "src/app/api/auth/app-exchange/route.ts",
  ]) {
    assert.ok(readWeb(caller).includes("setPending2fa("), `${caller} mints 2FA step-up`);
  }
  for (const verifier of [
    "src/app/api/auth/2fa/verify/route.ts",
    "src/app/api/auth/2fa/send-code/route.ts",
  ]) {
    const src = readWeb(verifier);
    assert.ok(src.includes("pending.sv !== undefined && pending.sv !== (user.session_version ?? 0)"), `${verifier} verifies pending.sv`);
  }
  const backup = readWeb("src/app/api/auth/2fa/backup-codes/route.ts");
  assert.ok(backup.includes("auth-2fa-backup-codes-email:"), "backup-codes rate limits per email");
  assert.ok(backup.includes("rateLimitKey("), "backup-codes uses rateLimitKey");

  const disable = readWeb("src/app/api/auth/2fa/disable/route.ts");
  assert.ok(disable.includes("claimBackupCode(user.id, claimedBackup)"), "disable atomically claims backup codes");

  const email = readWeb("src/lib/email.ts");
  assert.ok(email.includes("/[\\r\\n]/.test(message.to)"), "email rejects CRLF in recipient");
  assert.ok(email.includes("function escapeHtml("), "email escapes HTML values");
  assert.ok(email.includes("!/^https?:\\/\\//i.test(link)"), "resetEmail validates http(s) link scheme");
});

test("R4-DOS: chunked body streaming limit, bounded AI/TTS responses, and request-isolated AI failures", async () => {
  const handler = readWeb("src/lib/api-handler.ts");
  assert.ok(handler.includes("export async function readBoundedJson"), "exports readBoundedJson");
  assert.ok(handler.includes("req.body.getReader()"), "streams body bytes with ceiling");
  for (const rel of [
    "src/app/api/ai/route.ts",
    "src/app/api/ai/tts/route.ts",
    "src/app/api/byok/save/route.ts",
    "src/app/api/github/commit/route.ts",
    "src/app/api/github/batch-commit/route.ts",
    "src/app/api/github/repos/route.ts",
    "src/app/api/github/token/route.ts",
    "src/app/api/github/delete-repo/route.ts",
  ]) {
    assert.ok(readWeb(rel).includes("readBoundedJson("), `${rel} uses readBoundedJson`);
  }
  const aiRoute = readWeb("src/app/api/ai/route.ts");
  assert.ok(!aiRoute.includes("takeProviderFailures"), "api/ai must isolate failures per request");

  const aiLib = readWeb("src/lib/ai.ts");
  assert.ok(aiLib.includes("MAX_AI_RESPONSE_BYTES"), "caps upstream AI response bytes");
  assert.ok(aiLib.includes("failuresOut?: string[]"), "supports isolated per-request failure logs");

  const ttsLib = readWeb("src/lib/ai-tts-legs.ts");
  assert.ok(ttsLib.includes("MAX_TTS_AUDIO_BYTES"), "caps downloaded TTS audio bytes");
  assert.ok(ttsLib.includes("isSafeKokoroFetchUrl"), "validates Kokoro asset download URLs");
  assert.ok(ttsLib.includes('redirect: "error"'), "blocks SSRF redirects on TTS fetches");
});

test("R4-INFRA: SQL search_path migration 015, hardened Dockerfile/CI, and clean repo root", () => {
  const sql = readWeb("supabase/migrations/015_security_hardening_r4.sql");
  assert.ok(sql.includes("alter function public.bump_otp_attempts(uuid) set search_path = public;"));
  assert.ok(sql.includes("alter function public.delete_expired_pending_signups() set search_path = public;"));
  assert.ok(sql.includes("revoke all on function public.bump_otp_attempts(uuid) from public, anon, authenticated;"));

  const docker = readRepo("Dockerfile");
  assert.ok(docker.includes("npm ci --ignore-scripts"), "Docker installs with --ignore-scripts");
  assert.ok(docker.includes("USER node"), "Docker runs as non-root USER node");

  const dockerignore = readRepo(".dockerignore");
  assert.ok(dockerignore.includes(".env.*"), "dockerignore blocks all .env.* variants");
  assert.ok(dockerignore.includes("web/tests"), "dockerignore omits tests");

  const npmrc = readWeb(".npmrc");
  assert.ok(npmrc.includes("ignore-scripts=true"), "disables lifecycle install scripts by default");

  // Stale Fly/Tauri workflows removed (website-only, Fly abandoned);
  // the CI gate is the only workflow and keeps the same hardening.
  for (const wf of [".github/workflows/fly.yml", ".github/workflows/build-sign-windows.yml"]) {
    assert.equal(existsSync(join(repoRoot, wf)), false, `${wf} stale workflow removed`);
  }
  for (const wf of [".github/workflows/ci.yml"]) {
    const yml = readRepo(wf);
    assert.ok(yml.includes("permissions:\n  contents: read") || yml.includes("permissions:\r\n  contents: read"), `${wf} sets least-privilege permissions`);
    assert.ok(!yml.includes("@master"), `${wf} must not use mutable @master ref`);
    for (const m of yml.matchAll(/uses:\s*([^\s#]+)/g)) {
      assert.match(m[1], /@[0-9a-f]{40}$/, `${wf} action ${m[1]} must be pinned by full SHA`);
    }
  }

  assert.equal(existsSync(join(repoRoot, "tutor.md")), false, "stray root tutor.md moved to docs/");
  assert.equal(existsSync(join(repoRoot, "image.png")), false, "stray root image.png moved to docs/");
  assert.ok(existsSync(join(repoRoot, "docs/virtual-tutor-spec.md")), "spec moved to docs/");
  assert.ok(existsSync(join(repoRoot, "docs/virtual-tutor-strands.png")), "spec image moved to docs/");
  assert.equal(existsSync(join(webRoot, "src/components/AiTutor.tsx")), false, "dead AiTutor.tsx removed");
});
