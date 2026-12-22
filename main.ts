import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
// Fridge-as-wingman: the nightly re-check of unchanged leftovers is the
// proof of devotion the profile is selling.
const line =
  "Swipe right: he opens me fourteen times a night hoping the same leftover rice changed, so imagine how faithfully he'll check on you.";

// Guard the bounty format before writing: exactly one line, 1-200 chars.
if (line.length < 1 || line.length > 200 || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one line of 1-200 chars, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(scriptDir, process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, { encoding: "utf8" });
