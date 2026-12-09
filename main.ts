// A Dog's One-Line Yelp Review — make.fun bounty entry.
// Writes one funny one-line Yelp review, written by a dog, to /output/entry.txt.
// Node 22 runs TypeScript directly; no network, no file reads, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "Five stars. The vacuum roars in, eats the crumbs I was saving for later, and leaves without a thank-you. I barked at it the whole time — honestly the best part of my day.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to ${join(outDir, "entry.txt")}`);
