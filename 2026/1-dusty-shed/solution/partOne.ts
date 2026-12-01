export const partOne = (input: string) => {
  const ids: number[] = input.split("\r").map((string) => Number(string));
  const idCounts: Map<number, number> = new Map();

  for (let id of ids) {
    idCounts.set(id, (idCounts.get(id) ?? 0) + 1);
  }

  const sortedIds = [...idCounts]
    .map(([id]) => id)
    .sort((a, b) => (idCounts.get(b) ?? 0) - (idCounts.get(a) ?? 0));

  const threeMostCommonIds = sortedIds.slice(0, 3);

  return threeMostCommonIds.reduce((total, id) => total * id, 1);
};
