# 7 - Lava Flows

[Year index](../README.md) · [Puzzle](https://adventofcode.com/2026/day/7)

## Part One

Parse each rule into an absolute position, an offset from another location, or
a midpoint. Propagate known coordinates in either direction until `SHOVEL` is
resolved. See [partOne.ts](./solution/partOne.ts).

## Part Two

Find `X` using the same rules. Propagation alone can stall when several unknown
locations depend on each other. In that case, solve the rules as simultaneous
linear equations, separately for each coordinate:

- Absolute position: `A = position`.
- Offset: `A - B = offset`.
- Midpoint: `2A - B - C = 0`.

[solveConstraints.ts](./solution/solveConstraints.ts) uses exact integer
elimination and solves only for the requested result. Other locations may
remain underdetermined even when `X` has a unique answer.

## Testing

Paste the example inputs into `inputs/example1.txt` and `inputs/example2.txt`,
and your personal input into `inputs/input.txt`. Copy the first example into
the second file if both parts use the same example.

Set the expected answers in [index.test.ts](./index.test.ts). The Part One example
is already active; change each remaining `it.todo` to `it` as you work through
the puzzle. Pending tests do not execute the solution.

From the repository root:

```sh
npm test -- 2026/7-lava-flows
npm run test:watch -- 2026/7-lava-flows -t "Part One"
npm run test:watch -- 2026/7-lava-flows -t "Part Two"
```
