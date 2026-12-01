// Fortune in One Breath — a single-sentence fortune for a person living
// in 2026, short enough for a paper slip. The program validates the line
// against the kit gate (1–80 characters, exactly one sentence, one line)
// and writes it to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You will meet a stranger in your dark screen; welcome who you are becoming.";

// 80 characters is the paper slip's width: the line must be short enough
// to fit, so the length check runs first and fails loudly before any I/O.
const CHAR_LIMIT = 80;

function reject(reason: string): never {
  throw new Error("entry rejected: " + reason);
}

if (ENTRY.length < 1 || ENTRY.length > CHAR_LIMIT) {
  reject(`length ${ENTRY.length} is outside the 1–${CHAR_LIMIT} character gate.`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  reject("entry must be a single line with no line breaks.");
}
if (ENTRY.trim() !== ENTRY) {
  reject("entry must not start or end with whitespace.");
}
if (ENTRY.trim().length === 0) {
  reject("entry must not be only whitespace.");
}
if (ENTRY.includes("  ")) {
  reject("entry must not contain double spaces.");
}
const stops = ENTRY.match(/[.!?]/g) ?? [];
if (stops.length !== 1 || !ENTRY.endsWith(".")) {
  reject("entry must be exactly one sentence ending in a period.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, ENTRY, "utf8");

const roundTrip = readFileSync(target, "utf8");
if (roundTrip !== ENTRY) {
  reject("entry.txt read back differently from the line it was written from.");
}

console.log(ENTRY);
