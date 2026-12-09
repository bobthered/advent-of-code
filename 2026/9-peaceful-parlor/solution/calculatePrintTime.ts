import { isTile, tiles } from "./tiles.ts";
import type { Board } from "./types.ts";

export const calculatePrintTime = (board: Board): number => {
  let total = 0;
  for (let y = 0; y < board.length; y++) {
    for (let x = 0; x < board[y].length; x++) {
      const tile = board[y][x];
      if (isTile(tile)) total += tiles[tile].printTime * (1 + y + x * 1000);
    }
  }
  return total;
};
