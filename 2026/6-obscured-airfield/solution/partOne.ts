import { getCoordinates } from "./getCoordinates";

export const partOne = (input: string) => {
  const coordinates = getCoordinates(input);

  const width = Math.sqrt(coordinates.size);
  const center = (width - 1) / 2;

  for (const [id, [x, y]] of coordinates) {
    if (x === center && y === center) return id;
  }
};
