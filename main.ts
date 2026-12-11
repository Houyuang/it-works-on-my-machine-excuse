import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entry = readFileSync(join(here, "entry.txt"), "utf8");

if (!entry || entry.trim().length === 0) {
  console.error("entry.txt is empty");
  process.exit(1);
}

// Gate: the pool requires 1-200 characters of UTF-8 text, one line.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 200) {
  console.error(`entry.txt is ${charCount} characters; gate requires 1-200`);
  process.exit(1);
}
if (entry.includes("\n")) {
  console.error("entry.txt must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const outPath = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");

const back = readFileSync(outPath, "utf8");
if (back !== entry) {
  console.error("verification failed: written entry differs from source");
  process.exit(1);
}

process.stdout.write(entry);
