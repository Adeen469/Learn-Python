import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const webRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const page = readFileSync(
  join(webRoot, "src/app/editor/page.tsx"),
  "utf8"
);
const engine = readFileSync(
  join(webRoot, "src/app/editor/hooks/usePyodideEngine.ts"),
  "utf8"
);

test("run mode toggle: both options are visible in the editor header", () => {
  // Segmented group, not a single button that hides the active mode.
  assert.match(page, /role="group"/);
  assert.match(page, /aria-label="Run mode"/);
  assert.match(page, /Run on PC/);
  assert.match(page, /Run on browser/);
  // The old single toggle (label flips, active mode invisible) is gone.
  assert.doesNotMatch(page, /On my PC" : "Run on my PC"/);
});

test("run mode toggle: active state reflects runMode, click switches it", () => {
  assert.match(page, /aria-pressed=\{engine\.runMode === "pc"\}/);
  assert.match(page, /aria-pressed=\{engine\.runMode === "browser"\}/);
  // "Run on PC" goes through switchToPcMode (which also offers the
  // runner download card); "Run on browser" switches directly.
  assert.match(page, /onClick=\{switchToPcMode\}/);
  assert.match(page, /async function switchToPcMode\(\) \{[\s\S]*?engine\.setRunMode\("pc"\)/);
  assert.match(page, /onClick=\{\(\) => engine\.setRunMode\("browser"\)\}/);
  // Active option highlighted, inactive plain — same treatment as the
  // AI / Terminal header buttons.
  assert.match(page, /engine\.runMode === "pc" \? "bg-neutral-800 text-white"/);
  assert.match(page, /engine\.runMode === "browser" \? "bg-neutral-800 text-white"/);
});

test("run mode toggle: mode persists across reloads, semantics unchanged", () => {
  // Persisted in localStorage; browser stays the default.
  assert.match(engine, /localStorage\.getItem\("lp_run_mode"\) === "pc" \? "pc" : "browser"/);
  assert.match(engine, /localStorage\.setItem\("lp_run_mode", mode\)/);
  // Same branching underneath: PC mode skips Pyodide, browser mode runs it.
  assert.match(engine, /if \(runMode === "pc"\) \{/);
  assert.match(engine, /=== Executing \$\{targetFile\.path\} on your PC ===/);
});
