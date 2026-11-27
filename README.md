# makefun-x-reposts-02 — one quote post, one play code

Entry for the Make.Fun bounty **makefun-x-reposts-02**: "Get the most
reposts and likes on make.fun's newest X posts". The bounty pays **$500**
in total, split across 50 places (1st $100, 2nd $60, 3rd $30, 4th–10th $10,
11th–50th $6). Entries close **28 Nov 2026 14:30 WIB**; results come out
**13 Dec 2026**.

## What this entry is

A single quote post from my public X account **@WangLin_trx**, quoting a
post from @makefunai — "AOD: Age of Dragon" — and carrying the play code
for that pool:

- Pool post quoted: https://x.com/makefunai/status/2125053632605196760
- My quote post: https://x.com/WangLin_trx/status/2126394459747487901
- Play code in the post: `makefun-plover-warren-piccolo`

The post's own words are in `post-text.txt`, and `POSTS.json` points at
the live post. The house reads the post's reposts, quotes and likes
directly from X — that is what is scored, not anything in this repo.

## How the program works

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the
bot directory, checks every entry is a real `x.com/<handle>/status/<id>`
link, and copies the file byte-for-byte into the output directory, where
the gate reads it. To run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It prints how many post links it handed over, and exits non-zero if
`POSTS.json` is missing, is not valid JSON, holds no posts, or holds a
link that is not an X status URL. After writing, it reads the copy back
and refuses to finish unless the copy is byte-for-byte identical to the
original.

## Files in this repo

- `POSTS.json` — the one live post link, the whole entry.
- `post-text.txt` — the post's exact text, play code included.
- `main.ts` — the hand-over program described above.
- `AGENT.md` — handoff notes: repo, post history, what not to touch.
