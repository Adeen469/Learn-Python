import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8").replace(/\r\n/g, "\n");

// Inline mirror of runnerNoteForPackage in
// web/src/app/editor/lib/local-runner.ts (no TS imports in tests).
const RUNNER_ONLY_PACKAGES = [
  "kivy",
  "pygame",
  "pygame-ce",
  "pyqt5",
  "pyside6",
  "tkinter",
  "turtle",
  "wxpython",
];
function runnerNoteForPackage(name) {
  const norm = name.trim().toLowerCase().replace(/_/g, "-");
  return RUNNER_ONLY_PACKAGES.includes(norm) ? norm : null;
}

test("search 'pygame' shows the runner note, naming the package", () => {
  assert.equal(runnerNoteForPackage("pygame"), "pygame");
  assert.equal(runnerNoteForPackage("pygame-ce"), "pygame-ce");
  assert.equal(runnerNoteForPackage("  PyGame  "), "pygame");
  assert.equal(runnerNoteForPackage("pygame_ce"), "pygame-ce");
  assert.equal(runnerNoteForPackage("tkinter"), "tkinter");
  assert.equal(runnerNoteForPackage("turtle"), "turtle");
});

test("search a supported package shows NO note", () => {
  for (const ok of ["numpy", "pandas", "requests", "matplotlib", "flask", "pillow"]) {
    assert.equal(runnerNoteForPackage(ok), null, `${ok} must not get a note`);
  }
  assert.equal(runnerNoteForPackage(""), null);
  assert.equal(runnerNoteForPackage("   "), null);
  assert.equal(runnerNoteForPackage("game"), null);
});

test("search an unknown compiled package shows the generic runner note", () => {
  assert.equal(runnerNoteForPackage("kivy"), "kivy");
  assert.equal(runnerNoteForPackage("PyQt5"), "pyqt5");
  assert.equal(runnerNoteForPackage("wxPython"), "wxpython");
  assert.equal(runnerNoteForPackage("PySide6"), "pyside6");
});

test("source: the list in local-runner.ts matches the mirror, sorted", () => {
  const text = read("src/app/editor/lib/local-runner.ts");
  const block = text.split("RUNNER_ONLY_PACKAGES")[1].split("];")[0];
  const names = [...block.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(names, RUNNER_ONLY_PACKAGES, "mirror drifted from source");
  assert.deepEqual(names, [...names].sort(), "list not sorted");
  assert.match(text, /export function runnerNoteForPackage\(name: string\): string \| null/);
});

test("source: ModulesPanel renders the note for a matching search", () => {
  const panel = read("src/components/ModulesPanel.tsx");
  // Same download path as the editor header button — never a second
  // mechanism: the constant, not a hardcoded URL.
  assert.match(
    panel,
    /import \{\s*LOCAL_RUNNER_DOWNLOAD_URL,\s*runnerNoteForPackage,\s*\} from "@\/app\/editor\/lib\/local-runner";/
  );
  assert.doesNotMatch(panel, /raw\.githubusercontent/);
  // External tab: note computed from the search query, rendered above
  // the results grid.
  assert.match(panel, /const externalRunnerNote = runnerNoteForPackage\(externalQuery\);/);
  assert.match(panel, /\{externalRunnerNote && <RunnerNote pkg=\{externalRunnerNote\} \/>\}/);
  // PyPI tab: note under a matching result.
  assert.match(panel, /const pypiRunnerNote = pypiResult \? runnerNoteForPackage\(pypiResult\.name\) : null;/);
  assert.match(panel, /\{pypiRunnerNote && \(\s*<div className="mt-4">\s*<RunnerNote pkg=\{pypiRunnerNote\} \/>/);
  // The note names the package it is about.
  assert.match(panel, /function RunnerNote\(\{ pkg \}: \{ pkg: string \}\)/);
  assert.match(panel, /You can&rsquo;t run &lsquo;\{pkg\}&rsquo; in the browser/);
  // The five steps, in order: Python, runner, pip, Run on PC, run.
  assert.match(panel, /Install Python on your PC/);
  assert.match(panel, /href=\{LOCAL_RUNNER_DOWNLOAD_URL\}/);
  assert.match(panel, /download="runner\.py"/);
  assert.match(panel, /python runner\.py/);
  assert.match(panel, /pip install \{pkg\}/);
  assert.match(panel, /Turn on &lsquo;Run on PC&rsquo; in the editor/);
  assert.match(panel, /Run your project from the browser/);
});

test("tkinter and turtle get no pip step — they ship with Python", () => {
  const panel = read("src/components/ModulesPanel.tsx");
  const noteBlock = panel.split("function RunnerNote")[1].split("}\n\n")[0];
  // The pip step is conditional: bundled packages get the
  // "included with Python" line instead.
  assert.match(noteBlock, /pkg === "tkinter" \|\| pkg === "turtle"/);
  assert.match(noteBlock, /included with Python — nothing to install/);
  assert.match(noteBlock, /pip install \{pkg\}/);
  // `pip install tkinter` fails — the note must never render it.
  assert.doesNotMatch(noteBlock, /pip install tkinter|pip install turtle/);
  assert.equal(runnerNoteForPackage("tkinter"), "tkinter");
  assert.equal(runnerNoteForPackage("turtle"), "turtle");
});

test("honesty: the note never claims a package is missing from the catalog", () => {
  const panel = read("src/components/ModulesPanel.tsx");
  const noteBlock = panel.split("function RunnerNote")[1].split("}\n\n")[0];
  assert.doesNotMatch(noteBlock, /not in the catalog|not available|not found/i);
  assert.match(noteBlock, /compiled code or a display/);
  // pygame-ce IS in the browser catalog (it just cannot run there),
  // and numpy installs fine — the note must stay honest about both.
  const pyodide = read("src/lib/pyodide-packages.ts");
  assert.match(pyodide, /"pygame-ce"/);
  assert.match(pyodide, /"numpy"/);
  assert.equal(runnerNoteForPackage("numpy"), null);
  assert.equal(runnerNoteForPackage("pygame-ce"), "pygame-ce");
});
