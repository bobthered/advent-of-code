import { inferTile } from "./inferTile.ts";
import type { Board, Tile } from "./types.ts";

type RepairOptions = {
  isCandidateAllowed?: (tile: Tile, x: number, y: number) => boolean;
  onRepair?: (tile: Tile, x: number, y: number) => void;
};

// Repair in place so each deduction is available to later cells in the same pass.
export const repairBoard = (
  board: Board,
  { isCandidateAllowed, onRepair }: RepairOptions = {},
): Board => {
  let isChanged = true;
  while (isChanged) {
    isChanged = false;
    for (let y = 0; y < board.length; y++) {
      for (let x = 0; x < board[y].length; x++) {
        if (board[y][x] !== ".") continue;
        const tile = inferTile(board, x, y, isCandidateAllowed);
        if (tile === undefined) continue;
        board[y][x] = tile;
        onRepair?.(tile, x, y);
        isChanged = true;
      }
    }
  }

  // Ambiguous cells remain unknown and do not contribute to printing time.
  return board;
};
