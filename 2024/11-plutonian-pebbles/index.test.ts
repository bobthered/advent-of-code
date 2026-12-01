import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { partOne, partTwo } from "./solution.ts";

const example1 = await readFile(new URL("./inputs/example1.txt", import.meta.url), "utf8");

const input = await readFile(new URL("./inputs/input.txt", import.meta.url), "utf8");

describe("Part One", () => {
  it("Example - 6 blinks", () => {
    expect(partOne(example1, 6)).toBe(22);
  });
  it("User Puzzle Input - 25 blinks", () => {
    expect(partOne(input)).toBe(197357);
  });
});

describe("Part Two", () => {
  it("User Puzzle Input - 30 blinks", () => {
    expect(partTwo(input, 30)).toBe(1591642);
  });
  it("User Puzzle Input - 75 blinks", () => {
    expect(partTwo(input, 75)).toBe(234568186890978);
  });
});
