// Entry for the make.fun bounty "Phone Dies at 1%: One-Line Joke Contest".
//
// One constant, one file write. The joke lives in the string; everything
// else is plumbing to get it into entry.txt under whatever output
// directory the harness names, defaulting to /output. Deterministic by
// construction: same input (none), same bytes out, every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My phone at 1% has commitment issues: it says goodbye for twenty minutes, then dies mid-sentence like a soap opera star.";

function main(): void {
  // || rather than ??: a set-but-empty MAKEFUN_OUTPUT_DIR counts as unset,
  // so we fall back to /output instead of writing into the void.
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), JOKE + "\n", "utf8");
}

main();
