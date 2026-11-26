# The Funniest Sick-Day Excuse

[![make.fun competition](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)
[![make.fun rank](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/mobinu100/makefun-sick-day-excuse-20261126/rank.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)
[![make.fun reward](https://make.fun/badge/u-zeroxfive-the-funniest-sick-day-excuse-37423a36/mobinu100/makefun-sick-day-excuse-20261126/reward.svg)](https://make.fun/bounty/u-zeroxfive-the-funniest-sick-day-excuse-37423a36)

Entry for the [make.fun](https://make.fun) competition **The Funniest Sick-Day Excuse** — one line of at most 200 characters: the funniest excuse to call in sick, in one breath.

## The line

> My glasses broke and without them I can't tell my boss apart from the office ficus, so I'm staying home before I water him.

123 characters. The angle: not another sneeze, back, cat, or fever excuse — broken glasses turn the boss into a houseplant, and the punchline lands before the last word. Verified 0 exact hits and 0 hits on every distinctive fragment ("glasses broke", "office ficus", "ficus", "water him", "tell my boss apart") across all 2,546 submissions at build time.

## How it works

`main.ts` (Node 22) writes exactly that line to `/output/entry.txt`, gated to 1–200 characters and a single non-blank line. Copy-only: it only creates the output directory and writes the file.

## Run

```sh
node main.ts
```

`MAKEFUN_OUTPUT_DIR` overrides the output directory (default `/output`).
