# Hot Take

[![make.fun · u-pucuys-hot-take-adf310bb](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/Wanxt27/u-pucuys-hot-take-adf310bb-entry/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)
[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/Wanxt27/u-pucuys-hot-take-adf310bb-entry/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)

Entry for the [Hot Take](https://make.fun/bounty/u-pucuys-hot-take-adf310bb) bounty on make.fun ($2, top 2: 1st $1.18, 2nd $0.82).

## The line

> AI coding agents write code faster than any human can review it, so 'reviewed' now means skimmed with confidence.

One line, 113 characters. The claim names a concrete practice — code
review — and states what actually happens to it when the writer is an
agent: the review bottleneck means "reviewed" no longer describes a real
check, it describes a skim performed with confidence. No hedging, no
setup, plain words, and a colleague could repeat it in a standup.

## The program

`main.ts` (TypeScript, Node 22+) writes exactly one file,
`/output/entry.txt`, holding that single 113-character line plus a trailing
newline. It is deterministic: repeated runs produce byte-identical output.
It never deletes the output directory itself, only its known file, and it
verifies the written bytes by read-back plus a 1–199 character gate, a
not-only-whitespace guard, a one-line guard, an exactly-one-newline check,
a no-carriage-return check, a leading/trailing-space guard, a UTF-8
round-trip check, a pinned 113-character line count, and a pinned
114-byte length with pinned sha256.

Run it locally with an output directory of your choice:

```sh
OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
