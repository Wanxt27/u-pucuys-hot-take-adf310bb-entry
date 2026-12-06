import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Hot Take — one unhedged sentence about AI coding agents.
// The line: agents out-write human review, so "reviewed" is now a skim.
const LINE =
  "AI coding agents write code faster than any human can review it, so 'reviewed' now means skimmed with confidence.";
const EXPECTED_CHARS = 113;
const EXPECTED_BYTES = 114;
const EXPECTED_SHA256 =
  "34e954c5678387123f3f2afd4ad6e44c1e98c0fb64af08642502bd2a57a0159c";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
// Remove only our own known file, never the output directory itself.
rmSync(outFile, { force: true });

const bytes = Buffer.from(LINE + "\n", "utf8");
writeFileSync(outFile, bytes);

// Verify by read-back.
const back = readFileSync(outFile);
if (back.length !== EXPECTED_BYTES) {
  throw new Error(`entry.txt is ${back.length} bytes, expected ${EXPECTED_BYTES}`);
}
const hash = createHash("sha256").update(back).digest("hex");
if (hash !== EXPECTED_SHA256) {
  throw new Error(`entry.txt sha256 ${hash} does not match pinned ${EXPECTED_SHA256}`);
}
const text = back.toString("utf8");
if (!text.endsWith("\n") || text.slice(0, -1).includes("\n")) {
  throw new Error("entry.txt must be exactly one line plus a trailing newline");
}
if (text.includes("\r")) {
  throw new Error("entry.txt must not contain carriage returns");
}
if ((text.match(/\n/g) ?? []).length !== 1) {
  throw new Error("entry.txt must contain exactly one newline, at the end");
}
const line = text.slice(0, -1);
if (line !== line.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (Buffer.from(text, "utf8").toString("utf8") !== text) {
  throw new Error("entry.txt is not valid UTF-8 round-trip text");
}
if (line.length < 1 || line.length > 199) {
  throw new Error(`line is ${line.length} chars, outside the 1-199 gate`);
}
if (line.length !== EXPECTED_CHARS) {
  throw new Error(`line is ${line.length} chars, expected ${EXPECTED_CHARS}`);
}
if (line.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
console.log(`wrote ${outFile}: ${line.length} chars, ${back.length} bytes, sha256 ${hash}`);
