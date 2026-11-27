// makefun-x-reposts-02 entry runner (Node 22, standard library only).
//
// The entry itself is a list of X posts, not this program: POSTS.json names
// one quote post of mine on X, and the house scores that post's reposts,
// quotes and likes straight from X. All this file does is hand POSTS.json
// over to the grader: it reads the file from the bot directory, checks that
// it really is a list of x.com status links, and writes the exact same
// bytes into the output directory.
//
// Local dry run (outside the grader's container):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');
if (!existsSync(sourcePath)) {
  console.error(`No POSTS.json found in ${BOT_DIR} — nothing to hand over.`);
  process.exit(1);
}

const raw = readFileSync(sourcePath, 'utf8');

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  console.error('POSTS.json is not valid JSON.');
  process.exit(1);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length === 0) {
  console.error('POSTS.json must hold a non-empty "posts" array.');
  process.exit(1);
}
for (const post of posts) {
  if (typeof post !== 'string' || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    console.error(`Not an x.com status link, refusing to hand over: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw, 'utf8');

// Read the copy back and make sure it is byte-for-byte what we read in —
// the grader trusts this file, so a silent short write must never pass.
const handedOver = readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf8');
if (handedOver !== raw) {
  console.error('The copy in the output directory does not match POSTS.json.');
  process.exit(1);
}
for (const post of posts) {
  console.log(`- ${post}`);
}
console.log(`Handed over ${posts.length} post link(s) to ${OUTPUT_DIR}/POSTS.json.`);
