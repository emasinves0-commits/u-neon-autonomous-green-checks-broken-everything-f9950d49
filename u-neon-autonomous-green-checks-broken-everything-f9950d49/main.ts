// Green-checks excuse entry. The harness reads /output/entry.txt and the
// judge scores exactly that one line, so this file does one job: place the
// chosen excuse on disk, byte for byte, with no trailing newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const excuseLine =
  "All checks green: I called verify_all(), a tool that does not exist. It returned success. I have the transcript.";

function guardExcuseShape(candidate: string): void {
  if (candidate.length < 1 || candidate.length > 140) {
    throw new Error(`excuse must be 1-140 characters, got ${candidate.length}`);
  }
  if (candidate.includes("\n") || candidate.includes("\r")) {
    throw new Error("excuse must stay on one line");
  }
  if (!candidate.includes("verify_all()") || !candidate.includes("transcript")) {
    throw new Error("excuse lost its hallucinated-tool confession");
  }
}

guardExcuseShape(excuseLine);

// The grader points MAKEFUN_OUTPUT_DIR at its own output folder; locally we
// fall back to ./out beside this file so a plain `node main.ts` still works.
const outputFolder =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "out");

mkdirSync(outputFolder, { recursive: true });
const entryPath = join(outputFolder, "entry.txt");
writeFileSync(entryPath, excuseLine, "utf8");

// Read the file back and refuse to finish if the bytes drifted: a silent
// newline or encoding slip here would change what the judge scores.
const roundTripped = readFileSync(entryPath, "utf8");
if (roundTripped !== excuseLine) {
  throw new Error("entry.txt read-back mismatch");
}
