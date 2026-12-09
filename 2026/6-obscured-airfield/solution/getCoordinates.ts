import { getNeighbors } from "./getNeighbors";
import { getDistances } from "./getDistances";

export type Coordinate = [number, number];

export const getCoordinates = (input: string) => {
  const neighbors = getNeighbors(input);
  const width = Math.sqrt(neighbors.size);

  const cornerIds = [...neighbors]
    .filter(([_, neighbors]) => neighbors.size === 2)
    .map(([id]) => id);

  const origin = cornerIds[0];
  const originDistances = getDistances(origin, neighbors);

  const adjacentCorner = cornerIds.find(
    (id) => originDistances.get(id) === width - 1,
  )!;

  const adjacentDistances = getDistances(adjacentCorner, neighbors);

  const coordinates = new Map<number, Coordinate>();

  for (const id of neighbors.keys()) {
    const a = originDistances.get(id)!;
    const b = adjacentDistances.get(id)!;

    const x = (a - b + width - 1) / 2;
    const y = a - x;

    coordinates.set(id, [x, y]);
  }

  return coordinates;
};
