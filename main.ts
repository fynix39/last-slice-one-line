// Last Slice, One Line — a make.fun entry.
//
// The program writes a single funny line, spoken by the last slice of pizza
// left in the box that nobody took, to /output/entry.txt.
//
// It is deterministic (the same bytes on every run), reads no files, uses no
// network, and finishes in well under a second.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "They saved me for last because I'm the best slice. That was Tuesday. It's Sunday — I've started to suspect they were lying.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
