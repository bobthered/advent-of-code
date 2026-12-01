import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { partOne, partTwo } from "./solution.ts";

const example1 = await readFile(new URL("./inputs/example1.txt", import.meta.url), "utf8");
const input = await readFile(new URL("./inputs/input.txt", import.meta.url), "utf8");

describe("Part One", () => {
  it("Handles an empty disk and pointers crossing during a move", () => {
    expect(partOne("")).toBe(0);
    expect(partOne("111")).toBe(1);
  });
  it("Example", () => {
    expect(partOne(example1)).toBe(1928);
  });
  it("User Puzzle Input", () => {
    expect(partOne(input)).toBe(6382875730645);
  });
});

describe("Part Two", () => {
  it("Merges gaps separated by a zero-length file", () => {
    expect(partTwo("12023")).toBe(12);
  });
  it("Example", () => {
    expect(partTwo(example1)).toBe(2858);
  });
  it("User Puzzle Input", () => {
    expect(partTwo(input)).toBe(6420913943576);
  });
});
