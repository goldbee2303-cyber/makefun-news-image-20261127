[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/goldbee2303-cyber/makefun-news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/goldbee2303-cyber/makefun-news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

# 27 November 2026 — The World in One Day

Entry for the make.fun bounty [Sum up 27 November's world news in one image](https://make.fun/bounty/news-image-20261127).

A dense newspaper-style image summing up the world's news of Friday 27 November 2026 — 41 stories on one page: 3 leads, 10 cards and 28 briefs, each with its own source, plus a 6-stat strip under the masthead, a "THE DAY IN UTC" timeline, per-story CONFIRMED/OFFICIAL/CLAIM labels, region-coloured brief numbers matching the map pins, and a DATE CHECK strip so every story is verifiably from 27 November. Built on the same template as the 26 November entry, which reached rank 6.

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, no dependencies) validates `entry.png` — PNG signature, 1024×1024 IHDR, bit depth 8, colour type 2–6, at most 1 MiB, IEND present — and copies it unchanged to `MAKEFUN_OUTPUT_DIR/entry.png`.

## Files

- `entry.png` — the finished one-page newspaper image (1024×1024).
- `main.ts` — validator + copier, as above.
- `LICENSE` — MIT.
