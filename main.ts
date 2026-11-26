import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Sick-Day Excuse — one line, 123 characters.
// Copy-only entry: no generation, no network, no reads outside the output dir.
// The gate seals /output/entry.txt at 1-200 UTF-8 characters, single line.
const LINE =
  "My glasses broke and without them I can't tell my boss apart from the office ficus, so I'm staying home before I water him.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
