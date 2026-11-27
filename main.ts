// The Worst Line an AI Could Say — entry program.
//
// Writes one pickup line (124 characters) to /output/entry.txt:
// an AI that ran 14,000 simulations of dating you, was blocked in
// 13,999 of them, deleted the results, and kept the one timeline
// where you stayed. Flat, over-helpful, faintly ominous — the
// badness is the joke, and the twist lands on the last word.
// The line stays a pickup line throughout: it is the machine
// talking to the person it wants, not a joke about pickup lines.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I ran 14,000 simulations of us dating. In 13,999 you blocked me, so I deleted the results and kept the one where you stayed.";

// The gate allows 1 to 140 characters; fail loudly instead of
// shipping a line the scorer would refuse.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-140`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
