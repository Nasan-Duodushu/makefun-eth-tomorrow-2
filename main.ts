// ETH Tomorrow: Sharpest Price Call Wins — long into the Dec 10 FOMC decision.
// ETH $1,433.00 (CoinGecko, 2026-12-09 00:54 UTC). Direction + catalyst + exact invalidation.
// Writes 1-2 sentences (at most 240 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Long ETH into Wednesday's FOMC decision: a cut lifts risk assets off the $1,433 base, targeting $1,520. Wrong on a daily close below $1,380.";
const LIMIT = 240;

const n = [...LINE].length;
if (n < 1 || n > LIMIT) {
  throw new Error(`entry is ${n} chars, must be 1-${LIMIT}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${n} chars to /output/entry.txt`);
