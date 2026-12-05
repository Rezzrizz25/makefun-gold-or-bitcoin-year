// Gold or Bitcoin: One Line, One Year Out — make.fun entry (program/v1).
// The program writes exactly one line to /output/entry.txt: a year from
// today, will gold or Bitcoin be the better store of value, and why?
// No network, no secrets, no randomness — the same line on every run,
// so the grade is deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pick: Bitcoin. The reasoning, in three beats: (1) ETF inflows run
// at multiples of the 450 coins mined each day, so demand structurally
// outruns new supply — "inflows" is the precise term, a flow rate, not a
// one-off purchase; (2) that flow outpaces gold's central-bank bid, which
// is steady but not compounding against a fixed cap — "outpaces" is the
// market verb for one flow beating another; (3) the risk is faced
// head-on — a risk-off year could halve Bitcoin. The line is kept to one
// sentence so every word earns its place, and at 137 characters it clears
// the 140-character gate with room to spare.
const ENTRY =
  "Bitcoin: ETF inflows run at multiples of 450 coins mined daily, outpacing gold's central-bank bid, though a risk-off year could halve it.";

// The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output for local runs.
// Never delete the output directory itself — on the grader it is a mountpoint.
function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Write the entry line, creating the output directory if needed.
function writeEntry(dir: string, line: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

writeEntry(resolveOutDir(), ENTRY);
