// Your Instant Noodles' One-Line Yelp Review of Your Life Choices — entry for
// make.fun competition u-azazex-your-instant-noodles-one-line-yelp-review-of-7f2c8e27
//
// Writes ONE line (1-199 characters) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: two stars from the packet itself — third packet this week, boiled at
// 2:47am in the same unwashed mug, over an essay due at nine. The noodle gave
// its best three minutes; the payoff is what it got back.
// (179 characters: star rating folded into the complaint, the night's specifics,
// and a clean landing rather than a whine.)
const ENTRY =
  "Two stars: third packet this week, boiled at 2:47am in the same unwashed mug, over an essay due at nine. I gave him my best three minutes; he repaid me with chopsticks and regret.";

// Gate validation BEFORE writing: 1-199 chars, a single line with no
// \n or \r, not whitespace-only, no leading/trailing spaces.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry line is ${ENTRY.length} characters, must be 1-199`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte, and that it still passes the gate.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: entry.txt does not match ENTRY");
}
if (written.length < 1 || written.length > 199 || written.includes("\n") || written.includes("\r") || written.trim().length === 0) {
  throw new Error("verification failed: entry.txt fails the gate");
}
console.log(`Wrote ${written.length} characters to ${outPath}`);
