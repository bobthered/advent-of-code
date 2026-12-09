import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { partOne, partTwo } from "./solution/index.ts";

const example1 = await readFile(
  new URL("./inputs/example1.txt", import.meta.url),
  "utf8",
);
const example2 = await readFile(
  new URL("./inputs/example2.txt", import.meta.url),
  "utf8",
);
const input = await readFile(
  new URL("./inputs/input.txt", import.meta.url),
  "utf8",
);

// Set the first example's expected answer. Enable the remaining tests as you work.
describe("Part One", () => {
  it("Example", () => {
    expect(partOne(example1)).toBe("10185,13797");
  });
  it("User Puzzle Input", () => {
    expect(partOne(input)).toBe("17193,13857");
  });
});

describe("Part Two", () => {
  it.todo("Example", () => {
    expect(partTwo(example2)).toBe(0);
  });
  it("User Puzzle Input", () => {
    expect(partTwo(input)).toBe("10066,19624");
  });
});
