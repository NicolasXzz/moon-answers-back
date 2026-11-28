// The Moon Finally Answers Back — make.fun bounty u-mang-the-moon-finally-answers-back-781a7ec1.
// One line in the Moon's own voice: a 3 a.m. wish granted literally, with the
// punch landing mid-line and a tired final barb. 114 characters, inside the gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You wished on me at 3 a.m. to get your ex back. Done. He is outside howling now. Next time, wish for better taste.";

const OUT_PATH = "output/entry.txt";

// The gate allows 1–240 characters; refuse to write anything outside it.
if ([...LINE].length < 1 || [...LINE].length > 240) {
  throw new Error(`moon line is ${[...LINE].length} chars, outside the 1–240 gate`);
}

function writeEntry(line: string): string {
  mkdirSync("output", { recursive: true });
  writeFileSync(OUT_PATH, line + "\n", "utf8");
  return readFileSync(OUT_PATH, "utf8").trimEnd();
}

const written = writeEntry(LINE);
if (written !== LINE) {
  throw new Error("entry.txt does not match the moon line");
}
