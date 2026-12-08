// One Line, Anyone: Advice for a Fresh Start.
// Writes a single line of advice for someone starting over to
// <MAKEFUN_OUTPUT_DIR>/entry.txt (default: ./output/entry.txt).
// Deterministic: the same line on every run. No input, no network,
// no randomness, no dependencies beyond the Node standard library.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pack a box tonight, tuck one loved thing inside, open it at 9; the old you already paid for today.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 120) {
    throw new Error(`entry must be 1-120 characters, got ${chars}`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const words = LINE.trim().split(/\s+/).length;
  if (words > 22) {
    throw new Error(`entry must be at most 22 words, got ${words}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
