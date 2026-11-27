# Entry handoff: make.fun X reposts bounty ($500)

## Entry details

- Bounty: makefun-x-reposts-02 — "Get the most reposts and likes on make.fun's
  newest X posts", $500, entries close 28 Nov 2026 14:30 WIB, results 13 Dec.
- Repository: joyrichh/makefun-makefun-x-reposts-02.
- Published post (the entry's only post):
  https://x.com/WangLin_trx/status/2126394459747487901
- Quote target (pool post #1): https://x.com/makefunai/status/2125053632605196760
  (AOD: Age of Dragon).
- Posting copy: `post-text.txt`, retaining its paragraph breaks.
- Play code: makefun-plover-warren-piccolo (verified via
  GET /api/competitions/makefun-x-reposts-02/play-code, code n=0 of 4).
- Quota checked 28 Nov ~02:19 WIB: can_submit true, day cap 6 left 6,
  hard limit left 40, entries made 0.

## History of the post

- First attempt (02:12 WIB) published WITHOUT the play code line; verified
  missing by re-reading the live post (02:13 WIB). It was deleted (02:14 WIB,
  confirmed 404) and re-posted correctly (02:15 WIB) with the play code on its
  own line after a blank line. The deleted URL
  https://x.com/WangLin_trx/status/2126393799324946691 must never be used.
- The $250 post-x-promote quote does NOT count in this pool and is not listed
  in POSTS.json.

## Local program check

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cmp POSTS.json out/POSTS.json
```

The program uses only Node's standard library and copies the file unchanged.
Only genuine likes, reposts and quotes affect the score. Do not arrange fake,
purchased, self-made or coordinated engagement.

## Submission

Transcripts are bundled by the submitting agent from the recorded Muse
sessions (bundle --muse-usage). No transcripts may be invented, and nothing
is submitted here until the kit checks pass.
