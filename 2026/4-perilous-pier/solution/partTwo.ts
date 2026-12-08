import { partOne } from "./partOne";

export const partTwo = (input: string) => {
  const barcode = input.replace(/\r?\n/g, "");

  return partOne(barcode);
};
