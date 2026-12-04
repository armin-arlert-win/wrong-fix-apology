// The Apology After the Wrong Fix — make.fun entry.
// Writes one apology line to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm sorry — I fixed the wrong bug with total confidence, and I'm just as confident this apology will fix it.";

// The gate needs 1–200 characters of UTF-8 text, not only whitespace.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
