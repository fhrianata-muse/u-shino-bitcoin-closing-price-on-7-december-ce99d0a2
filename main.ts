// run285 — Bitcoin Closing Price on 7 December.
// Writes the chosen closing-price call (V1) to /output/entry.txt.
// The call is one line, 182 characters: a number first, then the mechanism
// (short-covering after a liquidation flush) and the level where it stalls.
import { writeFileSync, mkdirSync } from "node:fs";

const CALL =
  "$44,750: Short-covering after $3.6B+ in liquidations and a 9/100 Fear & Greed print fuels a dead-cat bounce that stalls just below $45,000 resistance ahead of the Dec 9 Fed decision.";

if (CALL.length < 1 || CALL.length > 240 || CALL.trim().length === 0) {
  throw new Error(`entry out of gate: ${CALL.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
