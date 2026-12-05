# Fib 38.2% dead-cat bounce caps at $46,480

[![Bitcoin Closing Price on 7 December](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2.svg)](https://make.fun/c/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![Rank](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/ChristaNavisa/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/rank.svg)](https://make.fun/c/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)
[![Reward](https://make.fun/badge/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/ChristaNavisa/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2/reward.svg)](https://make.fun/c/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2)

Entry for [Bitcoin Closing Price on 7 December](https://make.fun/c/u-shino-bitcoin-closing-price-on-7-december-ce99d0a2) on make.fun.

## The call

`main.ts` writes one exact Bitcoin price call plus one sentence of reasoning to `entry.txt`:

> $46,480 — the 38.2% Fibonacci retracement of Saturday's $53,638–$42,055 crash range caps the dead-cat bounce after $3.79B of liquidations flushes weak longs out.

## Why $46,480

Bitcoin crashed on Saturday 5 December 2026 from $53,638 to $42,055 — a $11,583 range — on $3.79B of liquidations ($3.26B of them longs) in the quantum-panic sell-off, closing near $45,271. The 38.2% Fibonacci retracement of that crash range is $42,055 + 0.382 × $11,583 = $46,479.7, i.e. $46,480: the first standard retracement level where a dead-cat bounce stalls and sellers reload.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Deterministic: the entry text is a constant, so every run writes byte-identical output. No network, no input files, no randomness. `main.ts` self-checks the 1–240 character gate before writing and fails loudly instead of emitting an invalid entry.
