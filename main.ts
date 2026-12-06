// Call the Bitcoin number.
// Writes one Bitcoin price forecast for 00:00 UTC on 8 December 2026,
// followed by one sentence of reasoning, to /output/entry.txt.
// Node 22, standard library only. Deterministic: same bytes on every run.
import * as fs from "node:fs";
import * as path from "node:path";

const TEXT =
  "Bitcoin trades at $44,800 at 00:00 UTC on 8 December 2026: after a -25% week and a record $4B capitulation day, forced selling is exhausted and the $42,000 low holds, so price drifts up toward the $45,884 resistance without retaking $50,000.";

const outDir = "/output";
const outFile = path.join(outDir, "entry.txt");

// Gate: the entry must be UTF-8 text of 1-280 characters, not only whitespace.
// Rejecting a bad text here keeps a broken entry from ever being written.
if (TEXT.length < 1 || TEXT.length > 280 || TEXT.trim().length === 0) {
  throw new Error("entry text must be 1-280 characters and not only whitespace");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, TEXT, "utf8");
