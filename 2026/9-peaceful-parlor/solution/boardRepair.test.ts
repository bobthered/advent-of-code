import { describe, expect, it } from "vitest";
import { calculatePrintTime } from "./calculatePrintTime.ts";
import { inferTile } from "./inferTile.ts";
import { repairBoard } from "./repairBoard.ts";

const toBoard = (rows: string[]) => rows.map((row) => row.split(""));

describe("Tile inference", () => {
  it.each([
    { tile: "|", rows: [".|.", "...", ".|."] },
    { tile: "-", rows: ["...", "-.-", "..."] },
    { tile: "F", rows: ["...", "..-", ".|."] },
    { tile: "7", rows: ["...", "-..", ".|."] },
    { tile: "L", rows: [".|.", "..-", "..."] },
    { tile: "J", rows: [".|.", "-..", "..."] },
  ])("infers $tile from connecting neighbors", ({ tile, rows }) => {
    expect(inferTile(toBoard(rows), 1, 1)).toBe(tile);
  });

  it("uses blocked neighbors to infer the remaining openings", () => {
    expect(inferTile(toBoard([".#.", "#..", "..."]), 1, 1)).toBe("F");
  });

  it("treats the board edges as blocked", () => {
    expect(inferTile(toBoard(["..", ".."]), 0, 0)).toBe("F");
  });

  it("preserves ambiguity when unknown neighbors allow multiple tiles", () => {
    expect(inferTile(toBoard([".|.", "...", "..."]), 1, 1)).toBeUndefined();
  });

  it("rejects contradictory connections instead of picking the first matching rule", () => {
    expect(() => inferTile(toBoard([".|.", "-.-", "..."]), 1, 1))
      .toThrow("No valid tile at (1, 1)");
  });
});

describe("Board repair", () => {
  it("revisits earlier cells after later deductions", () => {
    const board = toBoard(["F..7", "L.LJ", "F7F7", "LJLJ"]);
    expect(repairBoard(board)).toEqual(toBoard(["F7F7", "LJLJ", "F7F7", "LJLJ"]));
  });

  it("stops when no more deductions are possible and keeps ambiguous cells", () => {
    const board = toBoard(["....", "....", "....", "...."]);
    expect(repairBoard(board)).toEqual(toBoard(["F..7", "....", "....", "L..J"]));
  });
});

describe("Printing time", () => {
  it("weights both coordinates and counts only known pipe tiles", () => {
    expect(calculatePrintTime(toBoard(["F7.", "LJ#"]))).toBe(20060);
  });
});
