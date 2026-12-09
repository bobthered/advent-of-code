import { getCoordinates } from "./getCoordinates";
import { getLocations } from "./getLocations";

export const partOne = (input: string) => {
  const locations = getLocations(input);

  return getCoordinates(locations.get("SHOVEL")!, locations);
};
