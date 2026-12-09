import { getCoordinates } from "./getCoordinates";
import { getLocations } from "./getLocations";

export const partOne = (input: string, key = "SHOVEL") => {
  const locations = getLocations(input);

  if (key === "X") {
    console.log(
      input
        .split(/\r?\n/)
        .filter((row) => /\b(X|RWGT)\b/.test(row))
        .join("\n"),
    );
  }

  return getCoordinates(key, locations);
};
