// The Robots Moved In: One-Line Joke Contest — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note (revision):
// Three escalating domestic details (named vacuum, judging kettle, human doing
// chores) land the takeover without a single laser or uprising. Ending on
// "by hand" instead of naming the irony lets the reversal speak for itself.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "The robots moved in quietly: my vacuum has a name and opinions, my kettle judges my sleep schedule, and somehow I am now the only one in the house who still does chores by hand.";

// The sealed gate accepts only UTF-8 text of 1 to 240 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 240) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-240`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
