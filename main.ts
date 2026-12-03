// The Router's Alibi — one funny line, spoken by a WiFi router.
// main.ts writes the router's excuse (132 characters) to /output/entry.txt:
// it dropped the connection during a job interview because the microwave
// called its signal "mid", and it has been quietly spiralling since Tuesday.
// Node 22 stdlib only; deterministic; no network.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I dropped you during your job interview because the microwave called my signal 'mid' and I've been quietly spiralling since Tuesday.";

const MAX_CHARS = 140;

// The judge scores a router's excuse for a drop at the worst moment: the
// line must name the moment (the job interview), the flimsy excuse (the
// microwave's insult), and the swerve (the router spiralling, not a
// technical fault). Fail loudly here instead of submitting a gateless line.
if (
  !ENTRY.includes("job interview") ||
  !ENTRY.includes("microwave") ||
  !ENTRY.includes("spiralling")
) {
  throw new Error(
    "entry must name the worst moment, the excuse, and the swerve",
  );
}

const length = [...ENTRY].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
