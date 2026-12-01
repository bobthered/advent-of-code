import { describe, it, expect } from "vitest";
import { readFile } from "node:fs/promises";
import { partOne, partTwo } from "./solution.ts";

const example1 = await readFile(new URL("./inputs/example1.txt", import.meta.url), "utf8");
const input = await readFile(new URL("./inputs/input.txt", import.meta.url), "utf8");

describe("Part One", () => {
  it("Stops when a guard is enclosed by walls", () => {
    expect(partOne("###\n#^#\n###")).toBe(1);
  });
  it("Accepts LF and CRLF maps", () => {
    expect(partOne("...\n.^.\n...")).toBe(2);
    expect(partOne("...\r\n.^.\r\n...")).toBe(2);
  });
  it("Example", () => {
    expect(partOne(example1)).toBe(41);
  });
  it("User Puzzle Input", () => {
    expect(partOne(input)).toBe(5145);
  });
});

describe("Part Two", () => {
  it("Example", () => {
    expect(partTwo(example1)).toBe(6);
  });
  it("User Puzzle Input", () => {
    expect(partTwo(input)).toBe(1523);
  });
});
