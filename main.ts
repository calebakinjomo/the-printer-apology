// The Printer Apology — make.fun bounty
// Writes one line (<=120 chars) to /output/entry.txt:
// a deadpan apology from an office printer, with the punch at the end.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I ate your boarding pass. In my defence, it was the only first-class thing this office has ever printed.";

if (ENTRY.length > 120) {
  throw new Error(`Entry is ${ENTRY.length} chars, over the 120-char limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
