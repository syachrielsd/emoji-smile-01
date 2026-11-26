// One Emoji, One Smile — writes exactly one emoji to $MAKEFUN_OUTPUT_DIR/entry.txt
// Winner (see SCREENING.md): HEART HANDS, U+1FAF6. One grapheme, no words, no newline.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pick, as a Unicode escape so this source stays plain ASCII.
const EMOJI = "\u{1FAF6}"; // HEART HANDS

function fail(message: string): never {
  console.error(`FAIL: ${message}`);
  process.exit(1);
}

// Gate: exactly one emoji, 1-8 UTF-8 characters, no whitespace, no words.
const codePoints = [...EMOJI];
if (codePoints.length !== 1) {
  fail(`expected exactly 1 code point, got ${codePoints.length}`);
}
// Revision: a code-point count alone is not enough — a base character plus a
// variation selector is 2 code points but can look like one glyph. Require
// exactly one grapheme cluster as well, so a multi-code-point pick can never
// slip through the gate.
const graphemes = [...new Intl.Segmenter("en", { granularity: "grapheme" }).segment(EMOJI)];
if (graphemes.length !== 1) {
  fail(`expected exactly 1 grapheme, got ${graphemes.length}`);
}
const byteLength = Buffer.byteLength(EMOJI, "utf8");
if (byteLength < 1 || byteLength > 8) {
  fail(`expected 1-8 UTF-8 bytes, got ${byteLength}`);
}
if (/\s/.test(EMOJI)) {
  fail("emoji contains whitespace");
}
if (/[\uFE0F\u200D]/.test(EMOJI)) {
  fail("emoji contains a variation selector or joiner");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

writeFileSync(outPath, EMOJI, "utf8");

// Read back and verify byte-for-byte what was written.
const written = readFileSync(outPath);
const expected = Buffer.from(EMOJI, "utf8");
if (!written.equals(expected)) {
  fail(
    `verification failed: wrote ${written.toString("hex")}, expected ${expected.toString("hex")}`,
  );
}

console.log(`Wrote 1 emoji (${codePoints.length} code point, ${byteLength} bytes) to ${outPath}`);
