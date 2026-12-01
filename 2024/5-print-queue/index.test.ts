import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { partOne, partTwo } from "./solution.ts";

const example1 = await readFile(new URL("./inputs/example1.txt", import.meta.url), "utf8");
const input = await readFile(new URL("./inputs/input.txt", import.meta.url), "utf8");

describe("Part One", () => {
  it("Example", () => {
    expect(partOne(example1)).toBe(143);
  });
  it("User Puzzle Input", () => {
    expect(partOne(input)).toBe(4135);
  });
});

describe("Part Two", () => {
  it("Example", () => {
    expect(partTwo(example1)).toBe(123);
  });
  it("User Puzzle Input", () => {
    expect(partTwo(input)).toBe(5285);
  });
});
