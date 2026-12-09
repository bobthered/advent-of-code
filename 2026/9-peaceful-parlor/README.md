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

[partTwo.ts](./solution/partTwo.ts) calls `partOne(input, true)`. The optional
`isSingleCircuit` parameter defaults to `false`; enabling it selects
[repairCircuit.ts](./solution/repairCircuit.ts) instead of local-only repair.
Part One handles parsing and scoring in both modes. Circuit repair adds the
requirement that every trace must belong to one closed loop:

1. Apply the existing local deductions with `repairBoard`.
2. Track confirmed connections with [Circuit.ts](./solution/Circuit.ts),
   including connections from known pipes into still-unknown cells.
3. Reject any candidate that would close a loop containing fewer than all the
   board's traces. Such a loop could never connect to the remaining traces.
4. Repair cells with one remaining candidate, update their connections, and
   repeat while `isChanged` is true.
5. Verify every trace has two connections and all traces belong to one circuit,
   then calculate the printing time.

`Circuit` uses disjoint sets to track which cells are already connected without
walking entire paths for each candidate. These deductions solve both examples
and the personal input without guessing. If deductions stall on another board,
the solver reports ambiguity rather than returning an incomplete result.

## Testing

Both parts have active example and personal-input tests in
[index.test.ts](./index.test.ts). Part Two checks both the smaller and larger
examples. [repairCircuit.test.ts](./solution/repairCircuit.test.ts) compares the
repaired boards with the supplied layouts and independently walks the complete
personal-input circuit to verify all traces are connected and intact tiles are
preserved.

From the repository root:

```sh
npm test -- 2026/9-peaceful-parlor
npm run test:watch -- 2026/9-peaceful-parlor -t "Part One"
npm run test:watch -- 2026/9-peaceful-parlor -t "Part Two"
```
