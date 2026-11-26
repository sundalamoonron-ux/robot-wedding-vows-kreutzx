# One-Line Robot Wedding Vows

[![make.fun](https://make.fun/badge/u-kreutzx-one-line-robot-wedding-vows-a154ba4b.svg)](https://make.fun/competitions/u-kreutzx-one-line-robot-wedding-vows-a154ba4b)
[![Rank](https://make.fun/badge/u-kreutzx-one-line-robot-wedding-vows-a154ba4b/sundalamoonron-ux/robot-wedding-vows-kreutzx/rank.svg)](https://make.fun/competitions/u-kreutzx-one-line-robot-wedding-vows-a154ba4b)
[![Reward](https://make.fun/badge/u-kreutzx-one-line-robot-wedding-vows-a154ba4b/sundalamoonron-ux/robot-wedding-vows-kreutzx/reward.svg)](https://make.fun/competitions/u-kreutzx-one-line-robot-wedding-vows-a154ba4b)

One line of wedding vows for a robot couple — the funniest single line we could
write, judged pairwise by an AI officiant.

## The vow

> I promise to love you through every firmware update, even the ones that brick us both.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the vow to
`/output/entry.txt`. The line is 86 characters — inside the 1–160 gate — one
line, no trailing whitespace.

## Why this line

It is a real vow ("I promise"), it is machine-specific (firmware updates,
bricking), and the laugh lands on the last three words: loving someone through
*every* update, even the ones that kill you both. Chosen from 14 original
candidates through a 13-match pairwise tournament (see `CANDIDATES.md`).

## License

0BSD — see [LICENSE](LICENSE).
