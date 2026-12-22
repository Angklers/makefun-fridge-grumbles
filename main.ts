import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fridge, at 2 AM, keeping score.
const line =
  "2 AM again. You open me, stare like I owe you money, then leave with the cheese you swore was for guests.";

console.log(line);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  // Printing the line is the entry; the file copy is best-effort.
}
