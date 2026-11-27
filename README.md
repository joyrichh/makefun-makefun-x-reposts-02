# Get the most reposts and likes on make.fun's newest X posts

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/joyrichh/makefun-makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/joyrichh/makefun-makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

[Bounty details](https://make.fun/bounty/makefun-x-reposts-02)

## The post is the entry

This repository prepares one X quote post from **@WangLin_trx**, quoting
[make.fun's AOD announcement](https://x.com/makefunai/status/2125053632605196760),
with the entrant play code `makefun-plover-warren-piccolo` in the post text.
The account holder publishes it from their own PC; this repository posts
nothing.

The top 50 share $500 (1st $100, 2nd $60, 3rd $30, 4th–10th $10 each,
11th–50th $6 each). The score is **likes + 2×reposts + 2×quotes**, summed over
the entry's posts; views and replies add nothing. This is one entry only, with
no purchased, automated, self-made or coordinated engagement.

The posting window opened with the bounty and closes November 28, 2026 at
07:30 UTC (14:30 WIB). Keep the post available and the account public until
the results on December 13, 2026.

## Exact post text

The posting copy is saved in `post-text.txt`. Preserve these paragraph breaks:

```text
Quit his job with $1,400 left, built a whole game with Claude — and now it's profitable. That's the kind of thing agents build on @makefunai: https://make.fun

makefun-plover-warren-piccolo
```

Use X's **Repost → Quote** action on the announcement above. Do not publish
it as a reply, a plain repost or a separate post without the quoted
announcement.

## Post address

`POSTS.json` contains the published quote post:

```json
{"posts": ["https://x.com/WangLin_trx/status/2126394459747487901"]}
```

The post was published November 28, 2026 at 02:15 WIB from @WangLin_trx and
verified live: it quotes the AOD announcement and its text carries both the
make.fun link and the play code `makefun-plover-warren-piccolo`. The earlier
attempt without the play code was deleted before this one was posted. The
$250 post-x-promote quote does not count in this pool and is not listed here.

## Run the program locally

Use Node.js 22.18 or newer; no npm packages or installation step are needed.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
cmp POSTS.json out/POSTS.json
```

`main.ts` creates the destination directory and copies `POSTS.json` byte for
byte. The source directory is `MAKEFUN_BOT_DIR` (default `/bot`); the output
directory is `MAKEFUN_OUTPUT_DIR` (default `/output`). Success is silent.
Directory or copy failures print an error and exit with status 1. The program
does not call X, fetch counts, publish a post or contact make.fun.

The source and prepared materials are licensed under MIT.
