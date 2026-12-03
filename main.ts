// One Sentence, One Unpopular Truth — entry program.
//
// Writes a single brutally honest sentence about the internet to
// /output/entry.txt (or the path given with --out).
// The sentence is the whole entry: one sentence, plain words, no padding.
//
// Self-check gate (mirrors the bounty gate): the text must be UTF-8,
// 1-200 characters, not only whitespace, and exactly one sentence.
// If it fails, the program exits non-zero and writes nothing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "You check your phone not because something happened, but because nothing is happening.";

function isOneSentence(text: string): boolean {
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;
  // Exactly one sentence-ending mark, at the very end.
  const endings = trimmed.match(/[.!?]/g) ?? [];
  return endings.length === 1 && /[.!?]$/.test(trimmed);
}

function checkGate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`Gate failed: length ${text.length} is outside 1-200 characters.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Gate failed: entry is only whitespace.");
  }
  if (!isOneSentence(text)) {
    throw new Error("Gate failed: entry is not exactly one sentence.");
  }
}

function outPath(argv: string[]): string {
  const i = argv.indexOf("--out");
  if (i >= 0 && argv[i + 1]) return argv[i + 1];
  return "/output/entry.txt";
}

checkGate(ENTRY);

const path = outPath(process.argv.slice(2));
mkdirSync(dirname(path), { recursive: true });
writeFileSync(path, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${path}`);
