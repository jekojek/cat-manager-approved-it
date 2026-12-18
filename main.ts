// Two Hours Late, One Perfect Excuse (make.fun, program/v1)
//
// Writes the single judged line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node standard library only, no network,
// no clock, no randomness: every run writes byte-identical output.
//
// Gate (sealed scorer): entry.txt is UTF-8 text of 1 to 180 characters,
// not only white space. The brief: one short text message, under 25 words, that a person fires off to their boss after waking up two hours late.
// This program re-checks the gate on its own output.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Boss, sorry, woke up two hours late, cat asleep on my chest like a tiny manager approving it. Running in now, coffee in hand.';

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE + '\n', 'utf8');

// Self-gate: read back exactly what was written and enforce the rules.
const written = readFileSync(outPath, 'utf8');
const text = written.replace(/\n$/, '');
const chars = [...text].length;
if (chars < 1 || chars > 180) {
  console.error(`gate fail: entry.txt is ${chars} characters, must be 1..180`);
  process.exit(1);
}
if (text.includes('\n') || text.trim().length === 0) {
  console.error('gate fail: entry must be one non-empty line');
  process.exit(1);
}
if (/[\u0000-\u001f\u007f]/.test(text)) {
  console.error('gate fail: entry contains control characters');
  process.exit(1);
}
if (!text.endsWith('.')) {
  console.error('gate fail: entry must end as a finished line');
  process.exit(1);
}
if (text.includes('  ')) {
  console.error('gate fail: entry must not carry double spaces');
  process.exit(1);
}
if (text !== text.trim()) {
  console.error('gate fail: entry must not carry edge whitespace');
  process.exit(1);
}
if (!text.startsWith('Boss,')) { console.error('gate fail: text must address the boss'); process.exit(1); }
if (text.split(/\s+/).length >= 25) { console.error('gate fail: message must stay under 25 words'); process.exit(1); }
console.log(`entry.txt written: ${chars}/180 characters`);
console.log(text);
