import { partOne } from "./partOne";
import { waypointPositions } from "./waypointPositions";

export const partTwo = (input: string) => {
  const waypoints = input.split("");

  waypoints.sort(
    (a, b) =>
      ((6 - waypointPositions[a]) % 6) - ((6 - waypointPositions[b]) % 6),
  );

  return partOne(waypoints.join(""));
};
