export const waypointPositions: Record<string, number> = "roygbv"
  .split("")
  .reduce((obj: Record<string, number>, color, index) => {
    obj[color] = index;
    return obj;
  }, {});
