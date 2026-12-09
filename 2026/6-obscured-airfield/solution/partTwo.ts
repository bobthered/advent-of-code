import { getCoordinates } from "./getCoordinates";
import type { Coordinate } from "./getCoordinates";

export const partTwo = (
  input: string,
  knownCoordinates = new Map<number, Coordinate>([
    [1, [47, 30]],
    [2, [29, 59]],
    [3, [56, 35]],
  ]),
  targetId = 2026,
) => {
  const coordinates = getCoordinates(input);

  const orientations: ((point: Coordinate) => Coordinate)[] = [
    ([x, y]) => [x, y],
    ([x, y]) => [-x, y],
    ([x, y]) => [x, -y],
    ([x, y]) => [-x, -y],
    ([x, y]) => [y, x],
    ([x, y]) => [-y, x],
    ([x, y]) => [y, -x],
    ([x, y]) => [-y, -x],
  ];

  for (const orient of orientations) {
    const [x1, y1] = orient(coordinates.get(1)!);
    const [requiredX, requiredY] = knownCoordinates.get(1)!;

    const offsetX = requiredX - x1;
    const offsetY = requiredY - y1;

    const transform = (id: number): Coordinate => {
      const [x, y] = orient(coordinates.get(id)!);

      return [x + offsetX, y + offsetY];
    };

    const valid = [...knownCoordinates].every(([id, [x, y]]) => {
      const [actualX, actualY] = transform(id);

      return actualX === x && actualY === y;
    });

    if (valid) return transform(targetId).join(",");
  }

  throw new Error("No matching grid orientation found");
};
