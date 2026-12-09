import { calculatePrintTime } from "./calculatePrintTime.ts";
import { repairBoard } from "./repairBoard.ts";
import { parseBoard } from "./parseBoard.ts";
import { repairCircuit } from "./repairCircuit.ts";

export const partOne = (input: string, isSingleCircuit = false): number => {
  const board = parseBoard(input);
  const repairedBoard = isSingleCircuit ? repairCircuit(board) : repairBoard(board);
  return calculatePrintTime(repairedBoard);
};
