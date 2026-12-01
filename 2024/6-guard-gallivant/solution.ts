type Position = { x: number; y: number };
const directions = [[0, -1], [1, 0], [0, 1], [-1, 0]];

const parseMap = (input: string) => {
  const grid = input.trimEnd().split(/\r?\n/).map((row) => row.split(""));
  let start: Position | undefined;
  let direction = 0;
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      const index = "^>v<".indexOf(grid[y][x]);
      if (index >= 0) {
        start = { x, y };
        direction = index;
      }
    }
  }
  if (!start) throw new Error("Map must contain a guard");
  return { grid, start, direction };
};

const patrol = (
  grid: string[][],
  start: Position,
  initialDirection: number,
  obstacle?: string,
) => {
  let { x, y } = start;
  let direction = initialDirection;
  const states = new Set<string>();
  const visited = new Set<string>();
  while (grid[y]?.[x] !== undefined) {
    const state = `${x},${y},${direction}`;
    if (states.has(state)) return { visited, loop: true };
    states.add(state);
    visited.add(`${x},${y}`);
    const [dx, dy] = directions[direction];
    const nextX = x + dx;
    const nextY = y + dy;
    if (grid[nextY]?.[nextX] === "#" || `${nextX},${nextY}` === obstacle) {
      direction = (direction + 1) % 4;
    } else {
      x = nextX;
      y = nextY;
    }
  }
  return { visited, loop: false };
};

export const partOne = (input = "") => {
  const { grid, start, direction } = parseMap(input);
  return patrol(grid, start, direction).visited.size;
};

export const partTwo = (input = "") => {
  const { grid, start, direction } = parseMap(input);
  const baseline = patrol(grid, start, direction);
  const startKey = `${start.x},${start.y}`;
  let loops = 0;
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      const candidate = `${x},${y}`;
      if (grid[y][x] !== "." || candidate === startKey) continue;
      // An obstruction outside the original path cannot alter the patrol.
      if (!baseline.visited.has(candidate)) {
        if (baseline.loop) loops++;
        continue;
      }
      if (patrol(grid, start, direction, candidate).loop) loops++;
    }
  }
  return loops;
};
