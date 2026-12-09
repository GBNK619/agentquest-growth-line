import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Writes the single-sentence AgentQuest growth entry to entry.txt
// (no trailing newline; the file contains exactly the one line).
const line =
  "Award a limited First Check-In badge that only mints after 7 daily check-ins in a row, and show a live streak counter on the badge page so skipping a day visibly costs you the badge.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
