// Entry program for makefun-x-reposts-02 (Node 22, standard library only).
//
// The entry itself is the X post named in POSTS.json: one quote post by
// @WangLin_trx of a make.fun pool post, carrying make.fun and the play
// code. All this program does is hand that address over to the grader:
// it reads POSTS.json out of the repository, checks every address in it
// looks like a real X post link, writes the very same bytes to the
// output directory, then reads the copy back and refuses to finish
// unless the copy matches byte for byte. Nothing here touches the
// network, the clock, or any file outside the repository.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X post address, as X's Share button gives it.
const POST_LINK = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

const sourcePath = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(sourcePath);

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString('utf8'));
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error('POSTS.json must be an object with a "posts" array.');
  process.exit(1);
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length === 0 || posts.length > 15) {
  console.error(`POSTS.json must name 1 to 15 posts, found ${posts.length}.`);
  process.exit(1);
}

for (const link of posts) {
  if (typeof link !== 'string' || !POST_LINK.test(link)) {
    console.error(`Not an X post address: ${String(link)}`);
    process.exit(1);
  }
}

if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json names the same post address twice.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const targetPath = join(OUTPUT_DIR, 'POSTS.json');
writeFileSync(targetPath, raw);

const written = readFileSync(targetPath);
if (!written.equals(raw)) {
  console.error('The copy written to the output directory does not match POSTS.json.');
  process.exit(1);
}

for (const link of posts) {
  console.log(`- ${link}`);
}
console.log(`Handed over ${posts.length} post link(s) to ${targetPath}.`);
