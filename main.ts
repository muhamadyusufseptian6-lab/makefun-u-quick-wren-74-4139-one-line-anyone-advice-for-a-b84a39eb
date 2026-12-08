// SPDX-License-Identifier: MIT
// One Line, Anyone: Advice for a Fresh Start — make.fun bounty entry.
// Writes one line of advice (105 chars, 21 words, one line) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Text your old boss by 9, ask for one 20-minute call, and take the first yes: your old life still answers.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
