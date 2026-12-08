import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line of advice for someone starting over. Written fresh for this
// bounty: one scene, two prices, one decision made today, and a payoff
// ninety days out. 103 characters, 22 words.
const LINE =
  "Start with the $3 broom, not the $300 plan: a clean floor on day one beats a perfect map on day ninety.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Self-check against the kit gate (1-120 characters, one line, 22 words
// or fewer): fail loudly instead of shipping an entry the gate refuses.
if ([...LINE].length > 120 || LINE.includes("\n") || LINE.trim().split(/\s+/).length > 22) {
  throw new Error("entry line violates the kit gate");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
