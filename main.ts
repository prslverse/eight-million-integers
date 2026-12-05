// Eight Million Integers — main.ts (Node 22, stdlib only)
// Reads the sole /input/<id>.in, writes count/sum/min/max to /output/<id>.out.
// Byte-level parse — no string decode, no split, one pass.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'fs';
import { join } from 'path';

const IN = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// find the case file
const id = readdirSync(IN).find((f) => f.endsWith('.in'));
const b = readFileSync(join(IN, id));

let count = 0, sum = 0;
let min = 2147483647, max = -2147483648;
const n = b.length;
let i = 0;
while (i < n) {
  while (i < n && b[i] <= 32) i++;             // skip whitespace first
  if (i >= n) break;
  let neg = false;
  if (b[i] === 45) { neg = true; i++; }        // '-'
  let v = 0;
  while (i < n && b[i] >= 48 && b[i] <= 57) { v = v * 10 + (b[i] - 48); i++; }
  const x = neg ? -v : v;
  count++; sum += x;
  if (x < min) min = x;
  if (x > max) max = x;
}
try { mkdirSync(OUT, { recursive: true }); } catch {}
writeFileSync(join(OUT, id.replace(/\.in$/, '.out')),
  `${count}\n${sum}\n${min}\n${max}\n`);
