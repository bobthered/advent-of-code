// These expensive mining tests were disabled in the original project.
import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { partOne, partTwo } from "./solution.ts";

const example1 = await readFile(new URL("./inputs/example1.txt", import.meta.url), "utf8");

const input = await readFile(new URL("./inputs/input.txt", import.meta.url), "utf8");

describe.skip("Part One", () => {
  it("Example", () => {
    expect(partOne(example1)).toBe(609043);
  });
  it("User Puzzle Input", () => {
    expect(partOne(input)).toBe(346386);
  });
});

describe.skip("Part Two", () => {
  it("User Puzzle Input", () => {
    expect(partTwo(input)).toBe(9958218);
  });
});
