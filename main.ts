// One Line, No Mercy: Roast Your Codebase — entry program
// (make.fun program/v1, Node 22).
//
// The entry is a single line of text written to /output/entry.txt. The
// judge compares one-liners pairwise and weighs, most important first:
//   1. a roast of a messy codebase built on a specific mess a developer
//      would recognise;
//   2. lands the joke — a sharp turn, an exact detail, or an unexpected
//      comparison that is funny on a first read;
//   3. names a real, specific flaw, so the honesty stings and rings true;
//   4. every word working in one line under 180 characters, no filler,
//      no second sentence;
//   5. reads cleanly on the page, with no setup the reader has to decode.
// Crudeness for its own sake does not count. The roast lands on the
// codebase, never on a person.
//
// Three candidate lines were written and scored against that brief:
//
//   A. "The 2,000-line utils.js does everything except the one thing its
//      name promises: being useful." — 93 characters. Score 9/10. The
//      chosen line. The god-file target is exact (a 2,000-line utils.js
//      is a mess every developer recognises instantly), the turn is sharp
//      — it does everything except the one thing its name promises — and
//      the final beat, "being useful", is the laugh itself. Shortest of
//      the three, which also helps the size tie-break.
//
//   B. "Our TODOs are old enough to vote, and the only one ever closed
//      was the one that said 'fix this later'." — 102 characters.
//      Score 7.5/10. The TODO graveyard is a real, specific flaw and
//      "old enough to vote" is a good turn, but the second clause is
//      slightly muddled (TODOs are rarely "closed"), so the joke lands
//      softer than A's snap.
//
//   C. "Half this codebase is commented-out code we keep 'just in case',
//      like a hoarder who calls the garage an archive." — 112
//      characters. Score 8.5/10. The commented-out-code hoard is a real
//      flaw and the hoarder comparison is vivid and unexpected, but the
//      setup takes longer to land and the line is the longest of the
//      three, so A beats it on criteria 2 and 4.
//
// The chosen line is 93 characters of plain ASCII, inside the gate's
// 1–180 characters, and it is written byte-identically on every run:
// no randomness, no clock, no input — so the grader's two runs agree.

import { mkdirSync, writeFileSync } from "node:fs";

// The roast, exactly as judged. Written with no trailing newline so the
// file holds the line and nothing else (93 bytes).
const ROAST =
  "The 2,000-line utils.js does everything except the one thing its name promises: being useful.";

// Self-check the same gate the sealed scorer applies: UTF-8 text of
// 1–180 characters, not only white space. Refuse to write an invalid
// entry rather than ship one the judge never sees.
if (ROAST.length < 1 || ROAST.length > 180 || ROAST.trim().length === 0) {
  throw new Error(
    `roast fails the gate: ${ROAST.length} characters, must be 1-180 and non-blank`,
  );
}

// Guard the one-line rule as well as the length gate: the entry must be
// exactly one line, so refuse to write if it ever contains a newline.
if (/[\r\n]/.test(ROAST)) {
  throw new Error("roast fails the gate: entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
