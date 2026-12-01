import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { partOne, partTwo } from "./solution.ts";

const example1 = await readFile(new URL("./inputs/example1.txt", import.meta.url), "utf8");
const example2 = await readFile(new URL("./inputs/example2.txt", import.meta.url), "utf8");
const input = await readFile(new URL("./inputs/input.txt", import.meta.url), "utf8");

describe("Part One", () => {
  // it("Example", () => {
  //   expect(partOne(example1)).toBe(0);
  // });
  it("User Puzzle Input", () => {
    expect(partOne(input)).toBe(377891);
  });
});

describe("Part Two", () => {
  // it("Example", () => {
  //   expect(partTwo(example2)).toBe(14);
  // });
  it("User Puzzle Input", () => {
    expect(partTwo(input)).toBe(14110788);
  });
});
