export const partOne = (input: string, allowRotation = false) => {
  const map: string[][] = input
    .trim()
    .split(/\r?\n/)
    .map((row) => row.split(""));

  let totalSquares = 0;

  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      if (map[y][x] !== "#") continue;

      for (let dx = 1; dx < map[y].length - x; dx++) {
        const maxDy = allowRotation ? x : 0;

        for (let dy = 0; dy <= maxDy; dy++) {
          if (
            map[y + dy]?.[x + dx] === "#" &&
            map[y + dx]?.[x - dy] === "#" &&
            map[y + dx + dy]?.[x + dx - dy] === "#"
          )
            totalSquares++;
        }
      }
    }
  }

  return totalSquares;
};
