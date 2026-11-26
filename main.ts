import { mkdirSync, writeFileSync } from "node:fs";

// The Robot Vacuum's Funniest Excuse — one line, first-person machine voice.
// The vacuum owns the miss: its suction gives up under the rug and retreats
// to the dock. Deterministic output, no input, no network, no randomness.
const line =
  "My suction peeked under that rug, said nope, and rolled back to its dock to rethink its life.";

// Self-check: the gate only accepts 1–120 characters, so fail loudly here
// instead of shipping an invalid entry.
if (line.length < 1 || line.length > 120) {
  throw new Error(`entry line is ${line.length} characters, must be 1-120`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
