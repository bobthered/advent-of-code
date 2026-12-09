import { describe, expect, it } from "vitest";
import { getCoordinates } from "./getCoordinates";
import { getLocations } from "./getLocations";

describe("Coordinate constraints", () => {
  it("solves coupled midpoint rules when no rule has only one unknown", () => {
    const input = `A is at 0,0
B is at 12,24
X is between A and Y
Y is between X and B`;
    expect(getCoordinates("X", getLocations(input))).toBe("4,8");
    expect(getCoordinates("Y", getLocations(input))).toBe("8,16");
  });

  it("does not require unrelated locations to have unique coordinates", () => {
    const input = `A is at 0,0
B is at 12,24
X is between A and Y
Y is between X and B
OTHER is +1,+2 from UNKNOWN`;
    expect(getCoordinates("X", getLocations(input))).toBe("4,8");
  });

  it("reports genuinely underdetermined coordinates", () => {
    expect(() => getCoordinates("X", getLocations("X is between A and B")))
      .toThrow(/insufficient constraints/);
  });

  it("combines repeated references to the same location", () => {
    expect(getCoordinates("X", getLocations("A is at 6,8\nX is between X and A")))
      .toBe("6,8");
  });

  it("handles fractional coordinates and reversed instruction order", () => {
    const input = `A is at 0,0
B is at 1,2
X is between A and Y
Y is between X and B`;
    const reversed = input.split("\n").reverse().join("\r\n");
    expect(getCoordinates("X", getLocations(input))).toBe(`${1 / 3},${2 / 3}`);
    expect(getCoordinates("X", getLocations(reversed))).toBe(`${1 / 3},${2 / 3}`);
  });
});
