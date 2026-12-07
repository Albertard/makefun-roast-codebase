import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Your 'clean architecture' is one 3,000-line file called utils.ts, held together by TODOs from 2019 and a comment that just says 'do not touch, it works'";

const MIN_CHARS = 1;
const MAX_CHARS = 180;

function gate(entry: string): void {
  const chars = [...entry];
  if (chars.length < MIN_CHARS || chars.length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS} to ${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line with no newline");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

gate(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
