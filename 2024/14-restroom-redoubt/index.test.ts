import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { partOne, partTwo } from "./solution.ts";

const example1 = await readFile(new URL("./inputs/example1.txt", import.meta.url), "utf8");

const input = await readFile(new URL("./inputs/input.txt", import.meta.url), "utf8");

describe("Part One", () => {
  it("Example", () => {
    expect(partOne(example1, { height: 7, seconds: 100, width: 11 })).toBe(12);
  });
  it("User Puzzle Input", () => {
    expect(partOne(input)).toBe(224438715);
  });
});

describe("Part Two", () => {
  it("User Puzzle Input", () => {
    expect(partTwo(input)).toBe(7603);
  });
});
