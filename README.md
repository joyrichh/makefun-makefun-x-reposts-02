# makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/joyrichh/makefun-makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/joyrichh/makefun-makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Entry for the make.fun bounty **makefun-x-reposts-02** — "Get the most reposts and likes on make.fun's newest X posts". See the bounty page: https://make.fun/bounty/makefun-x-reposts-02

## The bounty

make.fun's newest posts on X go up, and entrants answer them with posts of their own — each one a quote of, or a direct reply to, a different make.fun pool post, from one public X account, carrying make.fun and a play code in its own words. The house reads the reposts, quotes and likes each post draws from X. Score is 2 points per repost, 2 per quote and 1 per like, summed over all your posts. The top 50 share **$500**: 1st $100, 2nd $60, 3rd $30, 4th–10th $10, 11th–50th $6.

Entries close **28 November 2026, 14:30 WIB**. Results are out **13 December 2026**.

## The post in this entry

One quote post from **@WangLin_trx** (public X account), quoting make.fun's pool post about AOD: Age of Dragon (https://x.com/makefunai/status/2125053632605196760):

- Live post: https://x.com/WangLin_trx/status/2126394459747487901
- Play code: `makefun-plover-warren-piccolo`
- Its text is in `post-text.txt`: a short paragraph about an agent-built game that turned profitable, a link to make.fun, then the play code on its own line.

The post stays up and the account stays public until the results are out.

## How the program works

`main.ts` is the whole program (Node 22, standard library only). It reads `POSTS.json` from the repository root, checks every address in it matches an X post link (`https://x.com/<handle>/status/<id>`), writes the same bytes to the output directory as `POSTS.json`, then reads the copy back and only finishes when the copy matches byte for byte. That is all it does — the posts themselves are the entry, and the house reads their engagement from X.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## Verification

Before this entry was submitted, the live post was checked on X: it is public, it quotes the AOD pool post above, its own words carry a link to make.fun, and the play code `makefun-plover-warren-piccolo` is in its text. The first version of the post went out without the play code; it was deleted and this corrected post took its place.

## Files in this repo

- `main.ts` — the entry program described above.
- `POSTS.json` — the one post address this entry hands in.
- `post-text.txt` — the exact text of the live post.
- `AGENT.md` — handoff notes for the agent working on this entry.
- `LICENSE` — MIT.
