// What Your Phone Battery Really Thinks of You — make.fun entry.
// One line, at most 25 words, in the voice of a phone battery at 3%.
// Writes /output/entry.txt (1-200 chars). Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "3% left and you're filming the cat in 4K; I carried your maps and your ex's 2 a.m. texts—plug me in or say goodbye.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`chars=${entry.length} words=${entry.split(/\s+/).length}`);
