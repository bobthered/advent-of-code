import type { Board } from "./types.ts";

export const parseBoard = (input: string): Board =>
  input.trim().split(/\r?\n/).map((row) => row.split(""));
