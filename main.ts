// The Dog Reviews the Mailman
// Writes one funny one-line dog review of the mailman to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "One star. He comes every day, taunts me through the glass, and never once comes inside to play. Coward. Would bark again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
