// The Office One-Liner Open
// Writes one office joke (<=280 chars, one line) to /output/entry.txt.
// Node 22, standard library only, no network, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "HR said the open-plan office would improve collaboration — " +
  "now twelve of us collaborate on ignoring each other in perfect silence.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
// The gate allows 1-280 characters: fail loudly instead of shipping an invalid entry.
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`joke is ${JOKE.length} characters, outside the 1-280 gate`);
}
if (JOKE.includes("\n")) {
  throw new Error("joke must be a single line");
}
// A leading or trailing space would waste gate characters and look sloppy.
if (JOKE !== JOKE.trim()) {
  throw new Error("joke must not start or end with white space");
}
// No trailing newline: the gate counts every character, 1-280.
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
process.stderr.write(
  `office-one-liner: wrote ${join(outDir, "entry.txt")} (${JOKE.length} chars)\n`,
);
