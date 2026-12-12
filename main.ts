// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// Writes one excuse line, in the router's own voice, to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I dropped you for the doorbell — it's livestreaming an empty porch in 4K, and frankly, nobody at the door is breaking news.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: 1-200 characters (counted as Unicode code points, so the
// em dash counts once), a single line, and not only white space.
const charCount = [...excuse].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`excuse must be 1-200 characters, got ${charCount}`);
}
if (excuse.trim().length === 0) {
  throw new Error("excuse must not be only white space");
}
if (excuse.includes("\n") || excuse.includes("\r")) {
  throw new Error("excuse must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
