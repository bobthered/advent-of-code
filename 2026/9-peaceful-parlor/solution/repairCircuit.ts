import { Circuit } from "./Circuit.ts";
import { repairBoard } from "./repairBoard.ts";
import type { Board } from "./types.ts";

export const repairCircuit = (board: Board): Board => {
  repairBoard(board);
  const circuit = new Circuit(board);
  repairBoard(board, {
    isCandidateAllowed: (tile, x, y) => circuit.isCandidateAllowed(tile, x, y),
    onRepair: (tile, x, y) => circuit.addTile(tile, x, y),
  });
  if (!circuit.isComplete()) {
    throw new Error("Unable to deduce a single closed loop: ambiguous traces remain");
  }
  return board;
};
