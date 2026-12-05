# One Line, 2027: The Bold Bitcoin and AI Call

[![Competition](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg)](https://make.fun/competitions/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![Rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/calebakinjomo/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/rank.svg)](https://make.fun/competitions/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![Reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/calebakinjomo/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/reward.svg)](https://make.fun/competitions/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

A program that writes one bold, checkable prediction about Bitcoin and AI in 2027.

## The entry

> Bitcoin tops $100,000 by June 2027 — the AI quantum scare that crashed it to $42,000 forces quantum-proof signatures, and AI demand buys the dip.

145 characters. It names Bitcoin, AI and 2027, stakes a falsifiable claim (a price and a date a reader in 2027 can check), and is grounded in the real 5 December 2026 crash: Bitcoin fell to ~$42,000 after the NSA/CISA/White House warning that frontier-AI discoveries threaten current cryptography, a −6,000 US jobs print, and $716M of spot-ETF outflows — while Bitcoin Core aims to draft quantum-resistant signature proposals by the end of January 2027.

## How it works

`main.ts` (Node 22) procedurally generates the line at runtime: it builds candidates from scored components — price targets ($100k / $150k / $200k), 2027 checkpoints, and mechanisms tied to the crash — scores each against the judge's published criteria (names all three, bold and falsifiable, concrete, tight, fresh angle), and writes the best one to `/output/entry.txt`. Deterministic: two runs produce byte-identical output.

```sh
node main.ts   # writes /output/entry.txt
```

## Bounty

[One Line, 2027: The Bold Bitcoin and AI Call](https://make.fun/competitions/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f) on make.fun.
