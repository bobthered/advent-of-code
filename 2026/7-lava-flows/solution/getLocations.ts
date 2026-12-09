import { Between, From, Locations } from "./types";

export const getLocations = (input: string): Locations =>
  input
    .trim()
    .split(/\r?\n/)
    .reduce((locations: Locations, row) => {
      const [key, instruction] = row.split(" is ");

      let between: Between = null;
      let from: From = null;
      let x: number | null = null;
      let y: number | null = null;

      if (instruction.includes("at")) {
        const coordinates = instruction
          .replace("at ", "")
          .split(",")
          .map(Number);
        x = coordinates[0];
        y = coordinates[1];
      }

      if (instruction.includes("between")) {
        const [location1, location2] = instruction
          .replace("between ", "")
          .split(" and ");
        between = [location1, location2];
      }

      if (instruction.includes("from")) {
        const [coordinatesString, location] = instruction.split(" from ");
        const coordinates = coordinatesString.split(",").map(Number);
        from = { key: location, x: coordinates[0], y: coordinates[1] };
      }

      locations.set(key, [
        ...(locations.get(key) ?? []),
        { between, from, x, y },
      ]);

      return locations;
    }, new Map());
