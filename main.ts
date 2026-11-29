// News image entry (Node 22, standard library only): the entry is the
// entry.png beside this file, drawn from real reporting of Saturday
// 28 November 2026. The program copies it to /output/entry.png and
// verifies the copy, so a bad write can never pass silently.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const source = new URL('./entry.png', import.meta.url);
const target = join(outDir, 'entry.png');
copyFileSync(source, target);

// Verify the copy: same bytes in, same bytes out.
const before = readFileSync(source);
const after = readFileSync(target);
// The entry must be a real PNG (magic bytes 89 50 4E 47).
if (before[0] !== 0x89 || before[1] !== 0x50 || before[2] !== 0x4e || before[3] !== 0x47) {
  throw new Error('entry.png is not a PNG file');
}
const digest = (buf: Buffer) => createHash('sha256').update(buf).digest('hex');
if (before.length !== after.length || digest(before) !== digest(after)) {
  throw new Error('entry.png copy failed verification');
}
console.log(`entry.png: ${after.length} bytes, sha256 ${digest(after)}`);
