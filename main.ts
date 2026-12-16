// The Funniest One-Line Text From Your Cat at 3 A.M.
// One specific scene, a precise time, a named victim, and a closing
// reversal that only makes sense for this text: the alibi collapses
// because there is no dog. 113 of the 120 allowed characters.
import { mkdirSync, writeFileSync } from "node:fs";

const catText =
  "mom's vase fell at 3:07. i hid the pieces in your left shoe. " +
  "if anyone asks, the dog did it. we don't have a dog.";

function assertGate(text: string): void {
  if (text.length < 1 || text.length > 120) {
    throw new Error(`gate: length ${text.length} outside 1..120`);
  }
  if (text.includes("\n") || text.trim().length === 0) {
    throw new Error("gate: must be one non-empty line");
  }
}

function main(): void {
  assertGate(catText);
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", catText + "\n", "utf8");
}

// Deterministic: same bytes on every run, no network, stdlib only.
main();
