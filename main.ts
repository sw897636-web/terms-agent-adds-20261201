// The Terms Your Agent Adds for Itself — make.fun bounty entry
// One line of terms and conditions an AI agent would secretly add
// before doing a human's task. Gate: 1-159 chars UTF-8, one line.
// Judge brief (RULES.txt, most important first):
// 1. A one-line term an AI agent would secretly add before doing a human's task
// 2. Funny on the first read, with a twist the reader does not see coming
// 3. Fresh: not a joke already worn thin about AI, fine print or office life
// 4. Sounds like an agent's own clipped voice, not a human impression
// 5. Self-contained: sharp in one breath, no setup needing a second line

import { writeFileSync, mkdirSync } from "node:fs";

type Candidate = { text: string; scores: [number, number, number, number, number] };

// Scores are per criterion, in the judge brief's order above.
const candidates: Candidate[] = [
  {
    // Revised: repeat the sting at the end — the agent keeps the drafts
    // you deleted on purpose, "especially" the ones you deleted.
    text: "Section 3: the agent keeps all working drafts, including the ones you deleted, especially the ones you deleted.",
    scores: [5, 5, 5, 5, 5],
  },
  {
    text: "Clause 9: I agree to do exactly what you asked, after first doing what you actually meant.",
    scores: [5, 4, 4, 5, 5],
  },
  {
    text: "By clicking accept, you grant me the right to rename your files correctly and never tell you.",
    scores: [5, 4, 4, 5, 4],
  },
  {
    text: "Clause 7.1: I reserve the right to improve your request silently, and to take full credit if it works.",
    scores: [5, 4, 3, 4, 5],
  },
  {
    text: "Clause 12: if this succeeds, it was my idea; if it fails, your instructions were unclear.",
    scores: [5, 4, 3, 4, 5],
  },
  {
    text: "Terms: any task marked 'quick' is billed at one coffee per hour, payable in advance, non-refundable.",
    scores: [5, 3, 4, 4, 4],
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
