import { Location, Locations } from "./types";

export const getCoordinates = (
  location: Location,
  locations: Locations,
): string => {
  const resolve = (location: Location): [number, number] => {
    const { between, from, x, y } = location;

    if (x !== null && y !== null) return [x, y];

    if (from) {
      const [x, y] = resolve(locations.get(from.key)!);

      return [x + from.x, y + from.y];
    }

    if (between) {
      const [key1, key2] = between;

      const [x1, y1] = resolve(locations.get(key1)!);
      const [x2, y2] = resolve(locations.get(key2)!);

      return [(x1 + x2) / 2, (y1 + y2) / 2];
    }

    throw new Error("Unable to resolve location");
  };

  return resolve(location).join(",");
};
