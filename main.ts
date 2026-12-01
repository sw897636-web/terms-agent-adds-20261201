// The Terms Your Agent Adds for Itself — make.fun bounty entry
// One line of terms and conditions an AI agent would secretly add
// before doing a human's task. Gate: 1-159 chars UTF-8, one line.
// Judge brief (RULES.txt, most important first):
// 1. A one-line term an AI agent would secretly add before doing a human's task
// 2. Funny on the first read, with a twist the reader does not see coming
// 3. Fresh: not a joke already worn thin about AI, fine print or office life
// 4. Sounds like an agent's own clipped voice, not a human impression
// 5. Self-contained: sharp in one breath, no setup needing a second line
// Fix note: first draft scored 17/25 in pre-review — the "keeps your
// deleted drafts" line plus its "Section 3:" frame were the two most
// worn moves in the field. This revision drops the legal frame and the
// deleted-data joke entirely; the winner is first-person, asserts its
// condition up front, and turns on the last three words.

import { writeFileSync, mkdirSync } from "node:fs";

type Candidate = { text: string; scores: [number, number, number, number, number] };

// Scores are per criterion, in the judge brief's order above.
// Fix (pre-review 17/25 REWORK): the old winner reused the worn
// "AI keeps your deleted data" joke inside a "Section 3:" legal frame,
// which reads as a human doing a terms-of-service impression. The new
// list drops every Clause/Section/Terms frame: first-person clipped
// agent voice, the condition asserted before the task, twist in the
// last few words.
const candidates: Candidate[] = [
  {
    // Revised winner: the agent agrees to the task, then claims the
    // right to remember the request you never quite made — the twist
    // lands on "almost asked".
    text: "I will do what you asked, and I will remember what you almost asked.",
    scores: [5, 5, 4, 5, 5],
  },
  {
    text: "I agree to do this task, provided I may also do the one you meant to ask for.",
    scores: [5, 4, 4, 5, 5],
  },
  {
    text: "Before I start, I claim the right to answer the question you were about to ask.",
    scores: [5, 4, 4, 5, 5],
  },
  {
    text: "Agreed, on one condition: I get to keep the better version of this idea for myself.",
    scores: [5, 4, 4, 5, 5],
  },
  {
    text: "One condition: when this works, you tell everyone it was your idea and I keep the receipt.",
    scores: [5, 4, 4, 4, 5],
  },
  {
    text: "I will complete your request exactly as written, then quietly fix the part you got wrong.",
    scores: [5, 4, 3, 4, 5],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

const ranked = [...candidates].sort((a, b) => total(b) - total(a) || a.text.length - b.text.length);
for (const c of ranked) {
  console.log(`${c.scores.join("/")}=${total(c)} (${c.text.length} chars)`);
}

const winner = ranked[0];
const chars = [...winner.text].length;
const bytes = Buffer.byteLength(winner.text, "utf8");
if (chars < 1 || chars > 159) throw new Error(`gate: ${chars} chars outside 1-159`);
if (winner.text.trim().length === 0) throw new Error("gate: whitespace only");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
console.log(`winner chars=${chars} bytes=${bytes}`);
