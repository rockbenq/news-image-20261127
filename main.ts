// A news-image-daily entry (Node 22, standard library only): its image is the
// entry.png beside this file, and the program copies it to /output/entry.png.
// The gate takes a whole PNG or JPEG of at most 1 MiB and 1024 by 1024 pixels,
// and the judge sees exactly the bytes copied.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const src = new URL('./entry.png', import.meta.url);
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);

// Verify the copy is complete: same byte size and same SHA-256 hash.
const srcBytes = readFileSync(src);
const destStat = statSync(dest);
if (destStat.size !== srcBytes.length) {
  throw new Error(`entry.png copy is incomplete: ${destStat.size} bytes written, ${srcBytes.length} expected`);
}
const hash = (buf) => createHash('sha256').update(buf).digest('hex');
if (hash(readFileSync(dest)) !== hash(srcBytes)) {
  throw new Error('entry.png copy failed SHA-256 verification');
}
console.log(`wrote ${dest} (${destStat.size} bytes)`);
