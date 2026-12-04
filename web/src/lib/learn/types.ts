// Learn content types — topic-based tutorials (W3Schools-style sidebar),
// NOT day-based. One entry per sidebar topic, keyed by slug.

export type TutorialBlock =
  | { type: "heading"; text: string }
  | { type: "para"; text: string }
  | { type: "code"; code: string; output?: string; title?: string }
  | { type: "list"; items: string[] }
  | { type: "note"; text: string }
  | { type: "tip"; text: string };

export interface LearnTutorial {
  slug: string;
  title: string;
  intro: string;
  blocks: TutorialBlock[];
  /** 3 hands-on tasks for the reader to try in the editor. */
  practice: string[];
  /** 3-5 takeaway lines. */
  summary: string[];
  /** Present only on Take a Test pages (replaces the old Code Challenge). */
  test?: LearnTest;
}

/** One multiple-choice question on a Take a Test page. */
export interface LearnTestMcq {
  question: string;
  /** Optional code snippet shown with the question (a real code block, with output). */
  code?: Extract<TutorialBlock, { type: "code" }>;
  options: string[];
  /** Index of the correct option in `options`. */
  correct: number;
}

/**
 * A Take a Test page: banks of theory + MCQ questions, all from the
 * topic's lessons. Each attempt picks 1 theory question (of 4–8)
 * and 4 MCQs (of 8–16) at random, and shuffles every MCQ's options
 * — so a reload is always a fresh test.
 */
export interface LearnTest {
  theoryBank: { question: string; answer: string }[];
  mcqBank: LearnTestMcq[];
}

/**
 * Short reference entry — for the Python Reference and Module
 * Reference sections. One signature, one short description, one
 * small example. Never a full tutorial.
 */
export interface LearnReference {
  slug: string;
  title: string;
  /** e.g. "abs(x)" or "str.upper()" — empty when there is no signature. */
  signature: string;
  description: string;
  exampleCode: string;
  exampleOutput?: string;
}
