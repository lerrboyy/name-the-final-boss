// Name the Final Boss — writes the boss name to /output/entry.txt.
//
// The name is the boss you meet when the story is already over: the
// credits have rolled, the screen has gone quiet, and something is still
// there. Three words, no title, no dark lord, no void — just the moment
// after the end.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const BOSS_NAME = "After the Credits";

// The gate refuses anything outside 1–60 characters, anything that is
// only whitespace, and anything spanning more than one line — check the
// name against those rules here so a bad name fails loudly instead of
// silently producing a zero-scored entry.
if (
  BOSS_NAME.length < 1 ||
  BOSS_NAME.length > 60 ||
  BOSS_NAME.trim().length === 0 ||
  BOSS_NAME.includes("\n")
) {
  throw new Error(`Invalid boss name: ${JSON.stringify(BOSS_NAME)}`);
}

// The grader mounts its output directory at /output. A local run may
// point elsewhere with OUTPUT_DIR so it never touches a shared /output.
const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true });

// Clear only the contents of the output directory, never the directory
// itself — the grader's /output is a mount point.
for (const entry of readdirSync(OUTPUT_DIR)) {
  rmSync(`${OUTPUT_DIR}/${entry}`, { recursive: true, force: true });
}

writeFileSync(OUTPUT_FILE, BOSS_NAME, "utf8");
