[![make.fun · u-coral-stork-91-apakah-semua-air-sama-09b3382a](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/iosai2035/is-all-water-the-same-20261202/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/iosai2035/is-all-water-the-same-20261202/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)

# Is All Water the Same? — Apakah Semua Air Sama?

One line. One answer. Is all water the same — and why?

This entry is a zero-dependency Node program (`main.ts`) that holds 18
original one-liner candidates — Indonesian and English — scores each one
against the judge's five criteria in order (on-topic answer with a reason,
wit, sharpness, clarity, originality; weights 5/4/3/2/1), prints the ranked
table, and writes only the winning line to `/output/entry.txt`.

## Run it

```sh
node main.ts
```

Deterministic: the same ranked table and the same winning line on every run.
The winner is a single line of 1–140 characters, verified by the program
itself before anything is written — and re-verified by reading the file
back after writing it.

## How the winner is chosen

Each candidate is scored 0–10 on the judge's five criteria, in the judge's
own order of importance, with weights 5 / 4 / 3 / 2 / 1:

| # | Criterion | Weight |
|---|-----------|-------:|
| 1 | A one-line answer to whether all water is the same, **and why** | 5 |
| 2 | Wit — funny and clever, lands quickly | 4 |
| 3 | Sharpness — a crisp, penetrating point | 3 |
| 4 | Clarity — easy to understand on first read | 2 |
| 5 | Originality — fresh, not a familiar water joke | 1 |

Ties break toward the shorter line (tighter is funnier), then toward the
earlier candidate, so the result is fully deterministic.

## Why this line wins

Water wears many names in Indonesian — *air mata* (tears), *air kelapa*
(coconut water), *air PDAM* (tap water) — and each one tastes, costs, and
means something different. Same word, different water: that is the whole
answer, in one breath.
