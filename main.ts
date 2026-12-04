import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Last Continue";

// Self-check: name must be 1-60 chars and not blank-only.
const len = [...NAME].length;
if (len < 1 || len > 60 || NAME.trim().length === 0) {
  console.error(`Invalid entry name: length ${len} is outside 1-60 or name is blank-only.`);
  process.exit(1);
}
console.log(`Entry name OK: ${len} characters.`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
