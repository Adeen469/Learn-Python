import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const webRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const engine = readFileSync(
  join(webRoot, "src/app/editor/hooks/usePyodideEngine.ts"),
  "utf8"
);
const runnerLib = readFileSync(
  join(webRoot, "src/app/editor/lib/local-runner.ts"),
  "utf8"
);

// Mirror of the Running-line rewrite in usePyodideEngine (the ticker
// updates this line once a second; the finish strips it).
const RUNNING_LINE_RE = /^Running… \d+s$/m;
const RUNNING_LINE_STRIP_RE = /^Running… \d+s\n?/m;

test("run progress: ticker rewrites the Running line in place, finish strips it", () => {
  let out = "=== Executing main.py on your PC ===\nConnecting to runner…\nRunning… 0s\n";
  out = out.replace(RUNNING_LINE_RE, "Running… 12s");
  assert.match(out, /Running… 12s\n$/);
  out = out.replace(RUNNING_LINE_STRIP_RE, "");
  assert.doesNotMatch(out, /Running…/);
  assert.match(out, /Connecting to runner…/);
});

test("run progress: staged status lines exist in the engine", () => {
  // PC mode: connecting stage, then the live Running line.
  assert.match(engine, /Connecting to runner…/);
  assert.match(engine, /Running… 0s/);
  // Browser mode: the wait before the first run is visible.
  assert.match(engine, /Loading Python…/);
  // GUI hint: mainloop blocks until the desktop window closes.
  assert.match(engine, /A window may have opened on your desktop — close it to finish the run\./);
});

test("run progress: ticker + finish lines carry elapsed time", () => {
  // 1s interval while a run is in flight.
  assert.match(engine, /setInterval\(\(\) => \{/);
  assert.match(engine, /Running… \$\{n\}s/);
  // Every finish line shows elapsed seconds.
  assert.match(engine, /=== Finished \(Exit 0\) in \$\{elapsed\}s ===/);
  assert.match(engine, /=== Finished \(Exit \$\{result\.exitCode\}\) in \$\{elapsed\}s ===/);
  assert.match(engine, /=== Timed out after \$\{elapsed\}s \(2 min limit\)/);
  assert.match(engine, /=== Execution Failed in \$\{runElapsedSeconds\(\)\}s ===/);
  // The finish strips the stale Running line instead of leaving it.
  assert.match(engine, /stripRunningLine\(prev\)/);
});

test("run progress: pygame counts as a GUI module needing the PC", () => {
  assert.match(runnerLib, /"pygame"/);
});
