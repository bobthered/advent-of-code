export const getDistances = (
  startId: number,
  neighbors: Map<number, Set<number>>,
): Map<number, number> => {
  const distances: Map<number, number> = new Map([[startId, 0]]);

  let currentIds = [startId];
  let distance = 0;

  while (currentIds.length > 0) {
    const nextIds: number[] = [];

    distance++;

    for (const id of currentIds) {
      for (const neighborId of neighbors.get(id) ?? []) {
        if (distances.has(neighborId)) continue;

        distances.set(neighborId, distance);
        nextIds.push(neighborId);
      }
    }

    currentIds = nextIds;
  }

  return distances;
};
