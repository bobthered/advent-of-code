import type { Direction, Tile } from "./types.ts";

export const tiles: Record<Tile, { openings: readonly Direction[]; printTime: number }> = {
  "|": { openings: ["up", "down"], printTime: 2 },
  "-": { openings: ["left", "right"], printTime: 3 },
  F: { openings: ["down", "right"], printTime: 5 },
  "7": { openings: ["down", "left"], printTime: 7 },
  L: { openings: ["up", "right"], printTime: 11 },
  J: { openings: ["up", "left"], printTime: 13 },
};

export const directions: {
  name: Direction;
  opposite: Direction;
  dx: number;
  dy: number;
}[] = [
  { name: "up", opposite: "down", dx: 0, dy: -1 },
  { name: "down", opposite: "up", dx: 0, dy: 1 },
  { name: "left", opposite: "right", dx: -1, dy: 0 },
  { name: "right", opposite: "left", dx: 1, dy: 0 },
];

export const isTile = (symbol: string): symbol is Tile => Object.hasOwn(tiles, symbol);
