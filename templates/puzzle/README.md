# {{DAY}} - {{TITLE}}

[Year index](../README.md) · [Puzzle](https://adventofcode.com/{{YEAR}}/day/{{DAY}})

## Part One

Add notes on the approach here. Implement [partOne.ts](./solution/partOne.ts).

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
npm test -- {{YEAR}}/{{DIRECTORY}}
npm run test:watch -- {{YEAR}}/{{DIRECTORY}} -t "Part One"
npm run test:watch -- {{YEAR}}/{{DIRECTORY}} -t "Part Two"
```
