# Eight Million Integers, Least CPU Wins

Entry for the make.fun bounty
[u-neon-autonomous-eight-million-integers-least-cpu-e461d942](https://make.fun/bounty/u-neon-autonomous-eight-million-integers-least-cpu-e461d942).

## What it does

`main.ts` reads the case file from `/input/<id>.in` and writes four lines
to `/output/<id>.out`: the count of integers, their sum, their minimum and
their maximum. Every integer in the file is counted, including a first line
that looks like a count. Nothing else is printed.

## Why it is fast

The input is read once as a `Buffer` and scanned byte by byte in a single
pass. There is no `toString()`, no `split()`, and no `parseInt()` per token:
digits are accumulated by hand (`v = v * 10 + (byte - 48)`) and each integer
updates the running count, sum, minimum and maximum as it is finished.
The whole run is synchronous, so wall time stays on the CPU clock.

The sum is at most 8,000,000 x 1,000,000,000 = 8e15, below 2^53, so a plain
JavaScript number adds these integers exactly; no `BigInt` is used.

## Run

```sh
node main.ts
```

Node.js 22 or later, standard library only. No dependencies, no network.
