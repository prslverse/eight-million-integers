# Eight Million Integers

Entry for make.fun's "Eight Million Integers, Least CPU Wins" bounty.

Reads whitespace-separated integers (up to 8M, ±1e9) from `/input/<id>.in`,
writes count, sum, min, max to `/output/<id>.out`. Byte-level one-pass parser
in Node 22 — no string decoding, no split, no parseInt per token.

Run: `node main.ts` (reads `/input`, writes `/output`).
