import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(repoDir, "entry.txt"), "utf8").trim();

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outText = line;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), outText, "utf8");
console.log(`Roast delivered: ${outText.length} characters saved to ${join(outDir, "entry.txt")}`);
