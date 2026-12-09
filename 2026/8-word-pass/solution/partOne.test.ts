import { describe, expect, it } from "vitest";
import { partOne } from "./partOne";

const puzzle = (seed: string, start: number, length: number) =>
  `Seed: ${seed}\nPassword start: ${start}\nPassword length: ${length}`;

// Keep the original construction as an independent reference for small inputs.
const construct = (seed: string, size: number) => {
  let sequence = seed;
  for (let step = 0; sequence.length < size; step++) {
    sequence += sequence.substring(step, 2 * step + 1).split("").reverse().join("");
  }
  return sequence;
};

describe("Password position lookup", () => {
  it("matches explicit construction across seed and reversed-block boundaries", () => {
    for (const seed of ["a", "ab", "abc", "abcde", "bdmwrvhq"]) {
      const sequence = construct(seed, 2200);
      for (let start = 1; start <= 2000; start++) {
        expect(partOne(puzzle(seed, start, 20)), `${seed}, position ${start}`)
          .toBe(sequence.substring(start - 1, start + 19));
      }
    }
  });

  it("preserves one-based positions and applies the Part Two offset", () => {
    expect(partOne(puzzle("abcde", 1, 5))).toBe("abcde");
    expect(partOne(puzzle("abcde", 1, 5), 5)).toBe("acbed");
    expect(partOne(puzzle("abcde", 60, 8), 100000000000000)).toBe("edebcaac");
  });

  it("handles an empty password and rejects invalid ranges", () => {
    expect(partOne(puzzle("abcde", 1, 0))).toBe("");
    expect(() => partOne(puzzle("abcde", 0, 1))).toThrow(/positive safe start/);
    expect(() => partOne(puzzle("abcde", 1, -1))).toThrow(/safe length/);
    expect(() => partOne(puzzle("abcde", Number.MAX_SAFE_INTEGER, 2))).toThrow(/safe length/);
  });
});
