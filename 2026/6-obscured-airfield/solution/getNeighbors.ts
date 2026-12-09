export const getNeighbors = (input: string) => {
  const neighbors = new Map<number, Set<number>>();

  input
    .trim()
    .split(/\r?\n/)
    .forEach((instruction) => {
      const [id, ids] = instruction.split("-");
      const lightId = Number(id);

      ids
        .split(",")
        .map(Number)
        .forEach((neighborId) => {
          neighbors.set(
            lightId,
            (neighbors.get(lightId) ?? new Set()).add(neighborId),
          );

          neighbors.set(
            neighborId,
            (neighbors.get(neighborId) ?? new Set()).add(lightId),
          );
        });
    });

  return neighbors;
};
