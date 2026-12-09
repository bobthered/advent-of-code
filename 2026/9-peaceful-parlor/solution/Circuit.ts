import { directions, isTile, tiles } from "./tiles.ts";
import type { Board, Tile } from "./types.ts";

// Track confirmed connections, including edges into still-unknown cells.
// Disjoint sets make it cheap to detect an edge that would close a short loop.
export class Circuit {
  private readonly board: Board;
  private readonly width: number;
  private readonly tileCount: number;
  private readonly parents: number[];
  private readonly sizes: number[];
  private readonly degrees: number[];
  private readonly edges = new Set<string>();

  constructor(board: Board) {
    this.board = board;
    this.width = board[0].length;
    this.tileCount = board.reduce((count, row) => count + row.filter((tile) => tile !== "#").length, 0);
    this.parents = Array.from({ length: this.width * board.length }, (_, id) => id);
    this.sizes = this.parents.map(() => 1);
    this.degrees = this.parents.map(() => 0);
    for (let y = 0; y < board.length; y++) {
      for (let x = 0; x < board[y].length; x++) {
        const tile = board[y][x];
        if (isTile(tile)) this.addTile(tile, x, y);
      }
    }
  }

  private find(id: number): number {
    while (this.parents[id] !== id) {
      this.parents[id] = this.parents[this.parents[id]];
      id = this.parents[id];
    }
    return id;
  }

  private edgeKey(a: number, b: number): string {
    return a < b ? `${a},${b}` : `${b},${a}`;
  }

  private connect(a: number, b: number): void {
    const edge = this.edgeKey(a, b);
    if (this.edges.has(edge)) return;
    let rootA = this.find(a);
    let rootB = this.find(b);
    if (rootA === rootB && this.sizes[rootA] < this.tileCount) {
      throw new Error("A closed loop excludes other traces");
    }
    if (this.degrees[a] >= 2 || this.degrees[b] >= 2) {
      throw new Error("A trace has more than two connections");
    }
    this.edges.add(edge);
    this.degrees[a]++;
    this.degrees[b]++;
    if (rootA !== rootB) {
      if (this.sizes[rootA] < this.sizes[rootB]) [rootA, rootB] = [rootB, rootA];
      this.parents[rootB] = rootA;
      this.sizes[rootA] += this.sizes[rootB];
    }
  }

  addTile(tile: Tile, x: number, y: number): void {
    for (const { name, opposite, dx, dy } of directions) {
      if (!tiles[tile].openings.includes(name)) continue;
      const neighbor = this.board[y + dy]?.[x + dx] ?? "#";
      if (neighbor === "#" ||
          (isTile(neighbor) && !tiles[neighbor].openings.includes(opposite))) {
        throw new Error(`Invalid trace connection at (${x}, ${y})`);
      }
      this.connect(y * this.width + x, (y + dy) * this.width + x + dx);
    }
  }

  // Local compatibility is checked by inferTile before this global constraint.
  isCandidateAllowed(tile: Tile, x: number, y: number): boolean {
    const id = y * this.width + x;
    const root = this.find(id);
    const roots = new Set([root]);
    let size = this.sizes[root];
    for (const { name, dx, dy } of directions) {
      if (!tiles[tile].openings.includes(name)) continue;
      const neighbor = (y + dy) * this.width + x + dx;
      // An existing forced connection does not introduce a new cycle.
      if (this.edges.has(this.edgeKey(id, neighbor))) continue;
      const neighborRoot = this.find(neighbor);
      if (roots.has(neighborRoot)) {
        if (size < this.tileCount) return false;
      } else {
        roots.add(neighborRoot);
        size += this.sizes[neighborRoot];
      }
    }
    return true;
  }

  isComplete(): boolean {
    if (this.tileCount === 0) return false;
    for (let y = 0; y < this.board.length; y++) {
      for (let x = 0; x < this.board[y].length; x++) {
        const tile = this.board[y][x];
        if (tile === "#") continue;
        const id = y * this.width + x;
        if (!isTile(tile) || this.degrees[id] !== 2 ||
            this.sizes[this.find(id)] !== this.tileCount) return false;
      }
    }
    return true;
  }
}
