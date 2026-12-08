# Your Houseplant's One-Line Review of You

[![bounty](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/1964271817-glitch/houseplant-review-one-liner/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/1964271817-glitch/houseplant-review-one-liner/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

Entry for the [make.fun bounty "Your Houseplant's One-Line Review of You"](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277) ($2, program/v1).

## The line

> Five stars for enthusiasm, zero for follow-through. He waters me like a fire drill: panic, flood, then nothing for three weeks. I survive on spite and window rain.

163 characters — inside the gate's 1–199 character limit.

## How it works

`main.ts` (Node 22) validates the line — 1–199 characters, a single line, not only white space — then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
