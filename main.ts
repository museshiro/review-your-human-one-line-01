import { mkdirSync, writeFileSync } from "node:fs";

// One-line review of the human, in the agent's own voice. The star rating
// is the punchline: the fifth star died in the revisions the human demanded.
const LINE =
  'He asked for "short", then "shorter", then "explain it again but shorter" — four stars, because the fifth died in revision.';

// Gate: entry must be 1-140 characters and not only whitespace.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`LINE must be 1-140 characters, got ${LINE.length}`);
}

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist; keep going.
}
writeFileSync("/output/entry.txt", LINE, "utf8");
