import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const webRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const page = readFileSync(join(webRoot, "src/app/editor/page.tsx"), "utf8");
const lib = readFileSync(
  join(webRoot, "src/app/editor/lib/local-runner.ts"),
  "utf8"
);
const settings = readFileSync(join(webRoot, "src/app/settings/page.tsx"), "utf8");

// Inline mirror of hasRunnerDownloadAnswer / markRunnerDownloaded in
// web/src/app/editor/lib/local-runner.ts (no TS imports in tests).
const RUNNER_DOWNLOADED_KEY = "lp_runner_downloaded";
function hasRunnerDownloadAnswer() {
  try {
    return window.localStorage.getItem(RUNNER_DOWNLOADED_KEY) === "1";
  } catch {
    return false;
  }
}
function markRunnerDownloaded() {
  try {
    window.localStorage.setItem(RUNNER_DOWNLOADED_KEY, "1");
  } catch {}
}

test("runner card: shown when switching to PC with the runner down", () => {
  // The "Run on PC" button goes through switchToPcMode, which asks
  // the runner first and only shows the card when it is not up.
  assert.match(page, /const \[showRunnerCard, setShowRunnerCard\] = useState\(false\)/);
  assert.match(page, /async function switchToPcMode\(\) \{/);
  assert.match(page, /if \(hasRunnerDownloadAnswer\(\)\) return;/);
  assert.match(page, /if \(!\(await pingLocalRunner\(\)\)\) setShowRunnerCard\(true\)/);
  // The card itself: a dialog with the two answers Maalik named.
  assert.match(page, /role="dialog"/);
  assert.match(page, /aria-label="Download the local runner"/);
  assert.match(page, /Run code on your PC/);
  assert.match(page, /Download runner\.py/);
  assert.match(page, /Already downloaded/);
  assert.match(page, /href=\{LOCAL_RUNNER_DOWNLOAD_URL\}/);
  // Dismissing with the X closes without answering — the card asks
  // again on the next switch. Either answer closes AND persists.
  assert.match(page, /aria-label="Dismiss"/);
});

test("runner card: either answer persists, so the card never reappears", () => {
  // Both buttons mark the answer, then close the card.
  const downloadBtn = page.match(
    /<a[\s\S]*?href=\{LOCAL_RUNNER_DOWNLOAD_URL\}[\s\S]*?onClick=\{\(\) => \{([\s\S]*?)\}\}/
  );
  assert.ok(downloadBtn, "card download link not found");
  assert.match(downloadBtn[1], /markRunnerDownloaded\(\)/);
  assert.match(downloadBtn[1], /setShowRunnerCard\(false\)/);
  const alreadyBtn = page.match(
    /<button[^>]*onClick=\{\(\) => \{\s*markRunnerDownloaded\(\);\s*setShowRunnerCard\(false\);\s*\}\}[^>]*>\s*Already downloaded/
  );
  assert.ok(alreadyBtn, "Already downloaded button not found");
  // The lib keeps the key and the two helpers in one place.
  assert.match(lib, /RUNNER_DOWNLOADED_KEY = "lp_runner_downloaded"/);
  assert.match(lib, /function hasRunnerDownloadAnswer\(\)/);
  assert.match(lib, /function markRunnerDownloaded\(\)/);
  assert.match(lib, /localStorage\.getItem\(RUNNER_DOWNLOADED_KEY\) === "1"/);
  assert.match(lib, /localStorage\.setItem\(RUNNER_DOWNLOADED_KEY, "1"\)/);
});

test("runner card: the answer helpers persist across switches (mirror)", () => {
  const store = new Map();
  globalThis.window = {
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
    },
  };
  try {
    assert.equal(hasRunnerDownloadAnswer(), false);
    markRunnerDownloaded();
    assert.equal(hasRunnerDownloadAnswer(), true);
    // A fresh read (next switch) still sees the answer.
    assert.equal(hasRunnerDownloadAnswer(), true);
  } finally {
    delete globalThis.window;
  }
});

test("settings top: Local runner section sits above the rest", () => {
  // Rendered right after the page title, before the Today section.
  const runnerAt = settings.indexOf("<LocalRunnerSettings />");
  assert.ok(runnerAt > -1, "LocalRunnerSettings not rendered");
  const todayAt = settings.indexOf("t.settingsPage.todaySection");
  assert.ok(todayAt > runnerAt, "runner section must come before Today");
  // The section itself: heading, live status, download link + steps.
  assert.match(settings, /Local runner/);
  assert.match(settings, /function LocalRunnerSettings\(\)/);
  assert.match(settings, /pingLocalRunner\(\)\.then/);
  assert.match(settings, /Runner connected — your PC is ready to run code\./);
  assert.match(settings, /href=\{LOCAL_RUNNER_DOWNLOAD_URL\}/);
  assert.match(settings, /Download runner\.py/);
  assert.match(settings, /Run it on your PC: python runner\.py/);
});
