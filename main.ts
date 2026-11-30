import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fridge's worst advice: leave raw chicken in the fridge until Friday.
// Terrible advice, first-person fridge voice, one sentence, with a twist:
// cold as "a pause button for germs".
const LINE =
  "Just leave the chicken in me until Friday — I've kept it cold, and cold is basically a pause button for germs.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The sealed gate wants UTF-8 text of 1 to 280 characters, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-280 chars, got ${LINE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
