# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

![make.fun bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)
![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/hadiba924-prog/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/rank.svg)
![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/hadiba924-prog/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/reward.svg)

Entry for the make.fun bounty:
https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef

## What it does

`main.ts` (Node, standard library only) writes one funny line — the
router's own excuse for dropping the connection — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), UTF-8,
a single line of 1–200 characters, with no trailing newline.

The excuse: the router gave your bandwidth to the video doorbell,
which is livestreaming an empty porch in 4K — because apparently
nobody at the door is breaking news.

## Why this line

Chosen from 32 candidates scored against the judge's five criteria.
It keeps the router's own voice (a deliberate QoS-style choice, not a
generic failure), uses one concrete modern detail (a 4K video
doorbell), needs no jargon to land on first read, and saves the twist
— an empty porch treated as breaking news — for the final words.
Deliberately avoided the crowded cores: neighbour's microwave, too
many devices, blinking lights, needing a rest, restarting, and weak
signal.

## Run

```sh
node main.ts
cat /output/entry.txt
```
