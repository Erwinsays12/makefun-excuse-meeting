// The Funniest Excuse for Skipping a Meeting — make.fun entry.
//
// A deterministic one-liner generator. The excuse below is the champion of
// a 12-candidate internal tournament judged against the competition's own
// rubric (on-topic, sharp surprising turn, true to office life, one tight
// line, fresh angle — no stock wifi/cat/dentist excuse). It is written
// verbatim to /output/entry.txt, well under the 200-character limit.
//
// Usage: node main.ts            -> writes /output/entry.txt
//        node main.ts <path>     -> writes <path> instead (local testing)

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CHAMPION =
  "Sorry, I can't make the standup — my laptop has unionised and is demanding a four-day week.";

function main(): void {
  const outputPath = process.argv[2] ?? "/output/entry.txt";
  if (CHAMPION.length === 0 || CHAMPION.length > 200) {
    throw new Error(
      `excuse is ${CHAMPION.length} characters, outside the 1-200 limit`,
    );
  }
  // The gate requires one line of text: refuse any excuse that smuggles a
  // second line in, so a future edit can never silently break the entry.
  if (/\r|\n/.test(CHAMPION)) {
    throw new Error("excuse must be a single line");
  }
  const line = CHAMPION.trim();
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line + "\n", "utf8");
}

main();
