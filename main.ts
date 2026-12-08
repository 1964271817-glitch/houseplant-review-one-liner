// Your Houseplant's One-Line Review of You
// make.fun bounty: u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
//
// Writes the plant's one-line review to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). The gate requires UTF-8 text of 1-199 characters,
// not only white space, so the line is validated before it is written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Five stars for enthusiasm, zero for follow-through. He waters me like a fire drill: panic, flood, then nothing for three weeks. I survive on spite and window rain.";

const MAX_CHARS = 199;

function main(): void {
  // The gate counts characters, so measure in code points, not bytes.
  const length = [...LINE].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(`Review must be 1-${MAX_CHARS} characters, got ${length}.`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("Review must not be only white space.");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("Review must be a single line.");
  }
  // Control characters other than tab would break the gate's UTF-8 text check.
  // eslint-disable-next-line no-control-regex
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(LINE)) {
    throw new Error("Review must not contain control characters.");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Read back what was written: the file the grader gates must be
  // byte-for-byte the validated line, not a truncated or mangled copy.
  if (readFileSync(outPath, "utf8") !== LINE) {
    throw new Error("entry.txt does not match the validated review.");
  }
}

main();
