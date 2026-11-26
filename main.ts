// Entry for the make.fun bounty "Sorry, I Heard That Wrong"
// (u-kiencx-sorry-i-heard-that-wrong-1858c729).
//
// The bounty asks for the funniest one-line apology a smart speaker gives
// after mishearing its owner, at most 140 characters. This program writes
// exactly one such line to /output/entry.txt and nothing else: no trailing
// newline, a single line, UTF-8, 127 characters.
//
// The line: the speaker misheard "play something relaxing" as an order for
// twelve singing llamas, and instead of cancelling, it leans into the
// mistake with cheerful confidence. The joke lands on the undercut —
// "frankly, they sound great" — the device apologising by doubling down.
//
// This file is the whole entry. It writes the line, validates it against
// the gate (1-140 chars, single line, no newline, not only whitespace),
// reads it back and compares it byte-for-byte, and only then reports
// success. If anything mismatches it throws, so a bad write can never
// silently pass as a valid entry.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry, I heard 'play something relaxing' as 'order twelve singing llamas.' They're on their way, and frankly, they sound great.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Validate the gate: 1-140 chars, a single line, no trailing newline.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`Line length ${LINE.length} is outside the 1-140 gate.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no newline characters.");
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace.");
}

// Read back what was written and compare it byte-for-byte with the line.
// A mismatch means the file on disk is not the entry we meant to submit,
// so fail loudly instead of reporting success.
const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== LINE) {
  throw new Error(
    `Read-back mismatch: file contains ${readBack.length} chars, expected ${LINE.length}.`,
  );
}

console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
console.log(LINE);
