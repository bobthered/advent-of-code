import { Locations } from "./types";
import { solveConstraints } from "./solveConstraints";

export const getCoordinates = (key: string, locations: Locations): string => {
  const coordinates = new Map<string, [number, number]>();

  let changed = false;

  const setCoordinates = (key: string, x: number, y: number) => {
    if (coordinates.has(key)) return;

    coordinates.set(key, [x, y]);
    changed = true;
  };

  do {
    changed = false;

    for (const [id, instructions] of locations) {
      for (const { between, from, x, y } of instructions) {
        if (x !== null && y !== null) {
          setCoordinates(id, x, y);
        }

        if (from) {
          const a = coordinates.get(id);
          const b = coordinates.get(from.key);

          if (b) {
            setCoordinates(id, b[0] + from.x, b[1] + from.y);
          }

          if (a) {
            setCoordinates(from.key, a[0] - from.x, a[1] - from.y);
          }
        }

        if (between) {
          const [key1, key2] = between;

          const a = coordinates.get(id);
          const b = coordinates.get(key1);
          const c = coordinates.get(key2);

          if (b && c) {
            setCoordinates(id, (b[0] + c[0]) / 2, (b[1] + c[1]) / 2);
          }

          if (a && c) {
            setCoordinates(key1, 2 * a[0] - c[0], 2 * a[1] - c[1]);
          }

          if (a && b) {
            setCoordinates(key2, 2 * a[0] - b[0], 2 * a[1] - b[1]);
          }
        }
      }
    }
  } while (changed && !coordinates.has(key));

  const result = coordinates.get(key);

  if (!result) return solveConstraints(key, locations);

  return result.join(",");
};
