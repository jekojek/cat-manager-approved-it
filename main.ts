// Two Hours Late — make.fun program/v1 entrypoint.
// The perfect excuse: a cat asleep on your chest is a tiny
// manager, and moving it would need written approval.
// Deterministic: no network, no clock, no randomness. The same
// bytes land in entry.txt on every run, on every machine.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'Boss, sorry, woke up two hours late, cat asleep on my chest like a tiny manager approving it. Running in now, coffee in hand.';

function fail(message: string): never {
  console.error(`gate fail: ${message}`);
  process.exit(1);
}

function checkLine(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) fail(`entry is ${chars} characters, must be 1..280`);
  if (text.includes('\n')) fail('entry must be a single line');
  if (text.trim().length === 0) fail('entry must not be blank');
  if (text !== text.trim()) fail('entry must not carry edge whitespace');
  if (text.includes('  ')) fail('entry must not carry double spaces');
  if (/[\u0000-\u001f\u007f]/.test(text)) fail('entry contains control characters');
  if (!text.startsWith('Boss, sorry,')) fail('line must open with the apology');
  if (!text.includes('two hours late')) fail('line must name the lateness');
  if (!text.includes('tiny manager')) fail('line must name the cat manager');
  if (!text.endsWith('.')) fail('line must end with a full stop');
  return chars;
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE + '\n', 'utf8');

// Read back exactly what was written and enforce the gate on it.
const written = readFileSync(outPath, 'utf8');
if (!written.endsWith('\n')) fail('entry.txt must end with a newline');
const text = written.slice(0, -1);
const chars = checkLine(text);
// Extra guard: coffee in hand proves the dash is real.
if (!text.includes('coffee in hand')) fail('line must keep the coffee');
if (text.split(' ').length < 14) fail('line is too thin for the brief');
console.log(`entry.txt written: ${chars}/280 characters`);
console.log(text);
