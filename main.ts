// One Line, Anyone: Advice for a Fresh Start — Make.fun bounty entry.
// A program that writes exactly one line of advice for someone starting
// over to /output/entry.txt. The advice names one small, doable first step
// for tonight: unpack one box, call one person — a fresh start is a pile
// of small, finished things, not one grand gesture.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Start tonight by unpacking one box and calling one person you miss: a fresh start is a pile of small, finished things.";

// The gate requires 1–120 characters of UTF-8 text, not only whitespace.
const MAX_ENTRY_CHARS = 120;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
