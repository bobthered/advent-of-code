# 9 - Peaceful Parlor

[Year index](../README.md) · [Puzzle](https://adventofcode.com/2026/day/9)

## Part One

[partOne.ts](./solution/partOne.ts) parses the board, repairs every tile that can
be determined, and calculates the total printing time.

- [tiles.ts](./solution/tiles.ts) defines each pipe's openings and printing time.
- [inferTile.ts](./solution/inferTile.ts) checks all six candidates against known
  neighbors. Unknown neighbors impose no constraint; board edges are blocked.
  A cell is repaired only when exactly one candidate remains.
- [repairBoard.ts](./solution/repairBoard.ts) repeats passes while `isChanged`
  is true, allowing each deduction to help resolve other cells. Ambiguous cells
  remain unknown after progress stops.
- [calculatePrintTime.ts](./solution/calculatePrintTime.ts) sums known pipe tiles
  using their printing times and coordinate weights.

## Part Two

Add notes on the approach here. Implement [partTwo.ts](./solution/partTwo.ts).

## Testing

Paste the example inputs into `inputs/example1.txt` and `inputs/example2.txt`,
and your personal input into `inputs/input.txt`. Copy the first example into
the second file if both parts use the same example.

Set the expected answers in [index.test.ts](./index.test.ts). The Part One example
is already active; change each remaining `it.todo` to `it` as you work through
the puzzle. Pending tests do not execute the solution.

From the repository root:

```sh
npm test -- 2026/9-peaceful-parlor
npm run test:watch -- 2026/9-peaceful-parlor -t "Part One"
npm run test:watch -- 2026/9-peaceful-parlor -t "Part Two"
```
