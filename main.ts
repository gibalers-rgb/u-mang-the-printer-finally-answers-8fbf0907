// The Printer Finally Answers — make.fun entry (program/v1).
//
// Writes the office printer's one-line comeback to /output/entry.txt.
// The line must be 1-240 characters, a single line, in the printer's own
// weary, literal, faintly passive-aggressive voice.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Revision 2: voice polish. "You printed" is the human's verb; print jobs
// are *sent* to the printer, so "You sent me" puts the machine at the
// centre of its own grievance and makes the confession land flatter.
const LINE =
  "You sent me 52 pages and read two of them. I jammed on page 3. That was not an accident.";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${text.length}`);
  }
  if (/\r|\n/.test(text)) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(dirname(OUT_FILE), { recursive: true });
  writeFileSync(OUT_FILE, text, "utf8");
  console.log(`wrote ${text.length} chars to ${OUT_FILE}`);
}

main();
