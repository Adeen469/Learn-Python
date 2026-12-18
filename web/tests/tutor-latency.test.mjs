import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { takeCompleteSentences, validateTtsBody } from "../src/lib/ai-tts.ts";
import {
  parseGeminiStreamDelta,
  parseOpenAiStreamDelta,
  validateAiRequest,
} from "../src/lib/ai.ts";

const testRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const readSrc = (p) => readFileSync(join(testRoot, p), "utf8");

test("takeCompleteSentences releases the first finished sentence only", () => {
  const { sentences, rest } = takeCompleteSentences(
    "List ek collection hai. Isme items order me rehte"
  );
  assert.deepEqual(sentences, ["List ek collection hai."]);
  assert.equal(rest, "Isme items order me rehte");
});

test("takeCompleteSentences does not split abbreviations or code fences", () => {
  assert.deepEqual(
    takeCompleteSentences("e.g. print use karo. Phir run karo. Baaki").sentences,
    ["e.g. print use karo.", "Phir run karo."]
  );
  const code = takeCompleteSentences(
    "Code dekho: ```python\nprint(1.5)\n``` Ye output dega. Aur"
  );
  assert.equal(code.sentences.length, 1);
  assert.match(code.sentences[0], /Ye output dega\.$/);
  assert.equal(code.rest, "Aur");
  // Unclosed fence: nothing is released early.
  assert.deepEqual(takeCompleteSentences("```python\nprint(1). Aur").sentences, []);
});

test("stream delta parsers keep spacing and ignore bad shapes", () => {
  assert.equal(
    parseOpenAiStreamDelta({ choices: [{ delta: { content: " ha" } }] }),
    " ha"
  );
  assert.equal(parseOpenAiStreamDelta({ choices: [] }), "");
  assert.equal(
    parseGeminiStreamDelta({
      candidates: [{ content: { parts: [{ text: "List" }, { text: " hai" }] } }],
    }),
    "List hai"
  );
  assert.equal(parseGeminiStreamDelta(null), "");
});

test("stream flag is Virtual-Tutor-only", () => {
  assert.equal(
    validateAiRequest({ virtualTutor: true, stream: true, question: "hi" }).ok,
    true
  );
  assert.equal(validateAiRequest({ stream: true, question: "hi" }).ok, false);
  assert.equal(
    validateAiRequest({ virtualTutor: true, stream: "yes", question: "hi" }).ok,
    false
  );
  // Editor AI requests are unchanged.
  assert.equal(validateAiRequest({ question: "hi", code: "print(1)" }).ok, true);
});

test("fast TTS flag validates", () => {
  assert.equal(validateTtsBody({ text: "Namaste.", fast: true }).ok, true);
  assert.equal(validateTtsBody({ text: "Namaste.", fast: "yes" }).ok, false);
  assert.equal(validateTtsBody({ text: "Namaste." }).ok, true);
});

test("tutor stream tries the small fast model before Gemini", () => {
  const ai = readSrc("src/lib/ai.ts");
  const streamSection = ai.slice(ai.indexOf("streamVirtualTutorReply"));
  assert.ok(
    streamSection.indexOf("openai/gpt-oss-20b") <
      streamSection.indexOf("streamGenerateContent"),
    "gpt-oss-20b leg must come before the Gemini leg"
  );
  assert.match(streamSection, /reasoning_effort: "low"/);
  assert.match(streamSection, /stream: true/);
});

test("route streams SSE and keeps editor skills out of the tutor prompt", () => {
  const route = readSrc("src/app/api/ai/route.ts");
  assert.match(route, /text\/event-stream/);
  assert.match(route, /if \(!body\.virtualTutor\) \{/);
  const tts = readSrc("src/app/api/ai/tts/route.ts");
  assert.match(tts, /validated\.body\.fast\s*\n?\s*\? \(\(await tryFreeLegs\(\)\)/);
});

test("client speaks sentences from the stream, with TTS prefetch", () => {
  const tutor = readSrc("src/components/VirtualTutor.tsx");
  assert.match(tutor, /fetchTutorReplyStreaming/);
  assert.match(tutor, /onSentence: \(sentence\) => enqueueSpeech\(sentence, replyIndex\)/);
  assert.match(tutor, /fast: true/);
  assert.match(tutor, /speechQueueRef/);
});
