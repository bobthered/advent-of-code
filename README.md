<div align="center">
    <h1>Advent of Code</h1>
    <img alt="banner" src="https://raw.githubusercontent.com/bobthered/advent-of-code/main/.github/advent-of-code.jpg" />
</div>

## Years

- [2026](./2026/README.md)
- [2025](./2025/README.md)
- [2024](./2024/README.md)
- [2023](./2023/README.md)
- [2022](./2022/README.md)
- [2015](./2015/README.md)

## Getting started

Personal Advent of Code solutions in JavaScript and TypeScript, tested with Vitest.
Use Node.js 22.12 or later and install dependencies with `npm ci`.

Start a puzzle with its published title. The year defaults to the current year
and the day defaults to one after the highest day already started:

```sh
npm run new -- "Puzzle Title"
```

Use `npm run new` for interactive prompts, or specify a day and year explicitly:

```sh
npm run new -- 1 "Puzzle Title"
npm run new -- 2026 1 "Puzzle Title"
```

The starter creates both parts, their examples and tests, and updates the year
and repository indexes. It refuses to overwrite an existing day.

## Working on a puzzle

```text
2026/1-puzzle-title/
  README.md             puzzle link, approach notes, and test commands
  inputs/
    example1.txt        Part One example
    example2.txt        Part Two example (copy the first if unchanged)
    input.txt           personal puzzle input
  index.test.ts         example and personal-input tests for both parts
  solution/
    index.ts            exports both parts
    partOne.ts
    partTwo.ts
```

Paste the inputs into the text files and set the expected answers in the test
file. The Part One example runs immediately and fails until implemented. Replace
`it.todo` with `it` to enable each remaining test as you work through the puzzle.
Pending tests do not execute their callbacks. Solution stubs throw until implemented.
Use the puzzle README to explain the approach and any useful observations.

Run or watch just that puzzle, optionally selecting one part:

```sh
npm test -- 2026/1-puzzle-title
npm run test:watch -- 2026/1-puzzle-title -t "Part One"
npm run test:watch -- 2026/1-puzzle-title -t "Part Two"
```

## Repository commands

| Command | Purpose |
| --- | --- |
| `npm test` | Run every puzzle and tooling test once |
| `npm run test:watch` | Watch tests while working |
| `npm run test:scaffold` | Check puzzle creation and index links |
| `npm run docs:index` | Rebuild year indexes from the files on disk |

Year indexes list started puzzles, with links to their code and tests. They do
not claim completion. Older puzzles retain their original file layouts; some
have no tests or unfinished parts. The expensive 2015 Day 4 mining tests remain
skipped, and the unfinished 2022 Day 13 example is marked pending.

New puzzle templates live in `templates/puzzle/`. The `create-problem` command
remains an alias for `new`.

On Windows PowerShell with script execution disabled, use `npm.cmd` in place of `npm`.
