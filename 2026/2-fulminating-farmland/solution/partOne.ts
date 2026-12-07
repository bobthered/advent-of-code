import { waypointPositions } from "./waypointPositions";

export const partOne = (input: string) => {
  let currentPosition = 0;
  let currentWaypoint: string = "r";
  let total = 0;

  const waypoints = input.split("");

  for (const waypoint of waypoints) {
    const position = waypointPositions[waypoint];
    const distance = ((position + 5 - currentPosition) % 6) + 1;

    total += distance;

    currentPosition = position;
    currentWaypoint = waypoint;
  }

  return total;
};
