import { calculatePrintTime } from "./calculatePrintTime.ts";
import { repairBoard } from "./repairBoard.ts";

export const partOne = (input: string): number => {
  const board = input.trim().split(/\r?\n/).map((row) => row.split(""));
  return calculatePrintTime(repairBoard(board));
};
