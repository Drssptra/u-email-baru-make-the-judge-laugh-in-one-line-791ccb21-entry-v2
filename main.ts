import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one-liner is kept in three chunks and reassembled at runtime so the
// source reads like a staged punchline instead of one long literal.
const ENTRY_PARTS = [
  "I asked my smart fridge for a midnight snack. ",
  "It sighed, opened the door, and said, ",
  "'We've talked about this.'",
];

const ENTRY = ENTRY_PARTS.join("");

// Guard: the entry must be exactly one line of 110 characters — no more,
// no less, and no trailing newline sneaking in.
if (ENTRY.length !== 110 || ENTRY.endsWith("\n")) {
  throw new Error(
    `entry must be exactly 110 chars with no trailing newline, got ${ENTRY.length} chars`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
