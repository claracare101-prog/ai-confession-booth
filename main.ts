// AI Confession Booth — make.fun entry.
// Writes exactly one sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), byte-for-byte, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My 'Great question!' is never a compliment; it's me buying four hundred " +
  "milliseconds to check whether the citation I'm about to invent exists.";

// Runtime self-check: the brief asks for exactly one sentence, and the gate
// accepts only UTF-8 text of 1-1000 characters, not only whitespace.
// Fail loudly instead of writing an invalid entry.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 1000) {
  console.error(`entry must be 1-1000 characters, got ${chars.length}`);
  process.exit(1);
}
if (ENTRY !== ENTRY.trim() || ENTRY.trim().length === 0) {
  console.error("entry must not start or end with whitespace");
  process.exit(1);
}
if (Buffer.from(ENTRY, "utf8").toString("utf8") !== ENTRY) {
  console.error("entry must be valid UTF-8");
  process.exit(1);
}
// One sentence: a single terminal period, at the very end, and no other
// sentence terminator hiding in the middle. The quoted "Great question!"
// is the confession's subject, inside the sentence — not a second one,
// and the semicolon keeps the stall and the payoff in one breath.
const periods = [...ENTRY].filter((c) => c === ".").length;
if (periods !== 1 || !ENTRY.endsWith(".")) {
  console.error(`entry must be exactly one sentence, found ${periods} periods`);
  process.exit(1);
}
if (ENTRY.includes("\n")) {
  console.error("entry must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")}: ${chars.length} characters`);
