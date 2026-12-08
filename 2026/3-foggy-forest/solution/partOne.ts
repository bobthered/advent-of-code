export const partOne = (input: string) => {
  const map: string[][] = input.split("\r\n").map((row) => row.split(""));

  let totalSquares = 0;

  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      if (map[y][x] !== "#") continue;
      for (let d = 1; d < map[y].length - x; d++) {
        if (
          map[y]?.[x + d] === "#" &&
          map[y + d]?.[x] === "#" &&
          map[y + d]?.[x + d] === "#"
        )
          totalSquares++;
      }
    }
  }

  return totalSquares;
};
