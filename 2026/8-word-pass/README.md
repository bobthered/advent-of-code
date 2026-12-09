# 8 - Word Pass

[Year index](../README.md) · [Puzzle](https://adventofcode.com/2026/day/8)

## Part One

The original implementation builds the sequence by appending reversed slices.
That works for the small Part One position, but stores every character before
the requested password.

[partOne.ts](./solution/partOne.ts) now looks up only the requested characters.
For a seed of length `n` (at least two), appended block `k` has length `k` and
starts at zero-based position `n + k(k-1)/2`. It reverses the earlier slice
from `k-1` through `2k-2`.

Find the block containing a requested position using triangular numbers. If the
position is offset `d` into block `k`, the same character is at earlier position
`2k-2-d`. Repeat until the position lies inside the seed. A one-character seed
simply repeats that character.

## Part Two

[partTwo.ts](./solution/partTwo.ts) uses the same lookup with the password start
increased by `100000000000000`. Each lookup quickly reduces the position, so
the implementation never constructs the enormous sequence. Memory depends on
the password length rather than its starting position.

## Testing

Paste the example inputs into `inputs/example1.txt` and `inputs/example2.txt`,
and your personal input into `inputs/input.txt`. Copy the first example into
the second file if both parts use the same example.

Both examples and personal-input tests are active in [index.test.ts](./index.test.ts).
[partOne.test.ts](./solution/partOne.test.ts) checks position lookup against the
original construction across 10,000 small password windows, including seed and
block boundaries.

From the repository root:

```sh
npm test -- 2026/8-word-pass
npm run test:watch -- 2026/8-word-pass -t "Part One"
npm run test:watch -- 2026/8-word-pass -t "Part Two"
```
