import { directions, isTile, tiles } from "./tiles.ts";
import type { Board, Tile } from "./types.ts";

export const inferTile = (
  board: Board,
  x: number,
  y: number,
  isCandidateAllowed: (tile: Tile, x: number, y: number) => boolean = () => true,
): Tile | undefined => {
  const candidates = (Object.keys(tiles) as Tile[]).filter((tile) =>
    directions.every(({ name, opposite, dx, dy }) => {
      const neighbor = board[y + dy]?.[x + dx] ?? "#";
      if (neighbor === ".") return true;

      const isConnected = tiles[tile].openings.includes(name);
      const isNeighborConnected = isTile(neighbor) && tiles[neighbor].openings.includes(opposite);
      return isConnected === isNeighborConnected;
    }),
  ).filter((tile) => isCandidateAllowed(tile, x, y));

  if (candidates.length === 0) throw new Error(`No valid tile at (${x}, ${y})`);
  return candidates.length === 1 ? candidates[0] : undefined;
};
