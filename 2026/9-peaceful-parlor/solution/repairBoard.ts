import { inferTile } from "./inferTile.ts";
import type { Board } from "./types.ts";

// Repair in place so each deduction is available to later cells in the same pass.
export const repairBoard = (board: Board): Board => {
  let isChanged = true;
  while (isChanged) {
    isChanged = false;
    for (let y = 0; y < board.length; y++) {
      for (let x = 0; x < board[y].length; x++) {
        if (board[y][x] !== ".") continue;
        const tile = inferTile(board, x, y);
        if (tile === undefined) continue;
        board[y][x] = tile;
        isChanged = true;
      }
    }
  }

  // Ambiguous cells remain unknown and do not contribute to printing time.
  return board;
};
