import { getDistances } from "./getDistances";

export const partOne = (input: string) => {
  const neighbors: Map<number, Set<number>> = new Map();

  input
    .trim()
    .split(/\r?\n/)
    .forEach((instruction) => {
      const [id, ids] = instruction.split(/-/);

      ids
        .split(/,/)
        .map(Number)
        .forEach((neighborId) => {
          neighbors.set(
            Number(id),
            (neighbors.get(Number(id)) ?? new Set()).add(neighborId),
          );
          neighbors.set(
            neighborId,
            (neighbors.get(neighborId) ?? new Set()).add(Number(id)),
          );
        });
    });

  const cornerIds: number[] = [...neighbors]
    .filter(([_, neighbors]) => neighbors.size === 2)
    .map(([id]) => id);

  const distances = cornerIds.map((id) => getDistances(id, neighbors));

  for (const id of neighbors.keys()) {
    const cornerDistances = distances.map((distance) => distance.get(id));

    if (new Set(cornerDistances).size === 1) return id;
  }
};
