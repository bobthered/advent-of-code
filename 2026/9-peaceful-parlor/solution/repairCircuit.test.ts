import { describe, expect, it } from "vitest";
import { readFile } from "node:fs/promises";
import { parseBoard } from "./parseBoard.ts";
import { repairCircuit } from "./repairCircuit.ts";
import { directions, isTile, tiles } from "./tiles.ts";

const readInput = (name: string) => readFile(new URL(`../inputs/${name}.txt`, import.meta.url), "utf8");

describe("Single-circuit repair", () => {
  it("reconstructs the smaller example exactly", async () => {
    expect(repairCircuit(parseBoard(await readInput("example2")))).toEqual(parseBoard(`F-7#F7
L7|FJ|
FJLJFJ
L7F7L7
FJ|L7|
L-J#LJ`));
  });

  it("reconstructs the larger example exactly", async () => {
    expect(repairCircuit(parseBoard(await readInput("example1")))).toEqual(parseBoard(`F7F-7F7F-7
|||FJ||L7|
||||FJL-J|
|LJLJF---J
L--7#L---7
F--JF-7F7|
|F7#L7||||
|||F7|LJLJ
|||||L---7
LJLJL----J`));
  });

  it("produces one loop covering every real-input trace without changing intact tiles", async () => {
    const original = parseBoard(await readInput("input"));
    const board = repairCircuit(original.map((row) => [...row]));
    const cells = board.flatMap((row, y) => row.flatMap((tile, x) => tile === "#" ? [] : [{ x, y }]));
    const start = cells[0];
    let current = start;
    let previous = "";
    const visited = new Set<string>();

    // Walk the pipe openings independently of Circuit's connectivity state.
    while (!visited.has(`${current.x},${current.y}`)) {
      const { x, y } = current;
      const id = `${x},${y}`;
      visited.add(id);
      const tile = board[y][x];
      if (!isTile(tile)) throw new Error(`Unrepaired trace at ${id}`);
      const neighbors = directions.filter(({ name }) => tiles[tile].openings.includes(name));
      for (const { dx, dy, opposite } of neighbors) {
        const neighbor = board[y + dy]?.[x + dx] ?? "#";
        if (!isTile(neighbor)) throw new Error(`Open circuit at ${id}`);
        expect(tiles[neighbor].openings).toContain(opposite);
      }
      const next = neighbors.find(({ dx, dy }) => `${x + dx},${y + dy}` !== previous)!;
      previous = id;
      current = { x: x + next.dx, y: y + next.dy };
    }
    expect(current).toEqual(start);
    expect(visited.size).toBe(cells.length);
    for (let y = 0; y < original.length; y++) {
      for (let x = 0; x < original[y].length; x++) {
        if (original[y][x] !== ".") expect(board[y][x]).toBe(original[y][x]);
      }
    }
  });

  it("accepts a complete circuit including its final closing edge", () => {
    expect(repairCircuit(parseBoard("F7\nLJ"))).toEqual(parseBoard("F7\nLJ"));
  });

  it("rejects separate closed circuits", () => {
    expect(() => repairCircuit(parseBoard("F7F7\nLJLJ"))).toThrow(/excludes other traces/);
  });

  it("rejects pipes that leave the board", () => {
    expect(() => repairCircuit(parseBoard("|"))).toThrow(/Invalid trace connection/);
  });

  it("reports remaining ambiguity instead of returning a partial score", () => {
    expect(() => repairCircuit(parseBoard("....\n....\n....\n....")))
      .toThrow(/ambiguous traces remain/);
  });
});
