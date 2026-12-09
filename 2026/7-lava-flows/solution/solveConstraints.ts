import type { Locations } from "./types";

type Equation = { terms: Map<string, bigint>; x: bigint; y: bigint };

const gcd = (a: bigint, b: bigint): bigint => {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) [a, b] = [b, a % b];
  return a;
};

const simplify = (row: Equation) => {
  for (const [key, value] of row.terms) if (value === 0n) row.terms.delete(key);
  let divisor = gcd(row.x, row.y);
  for (const value of row.terms.values()) divisor = gcd(divisor, value);
  if (divisor > 1n) {
    for (const [key, value] of row.terms) row.terms.set(key, value / divisor);
    row.x /= divisor;
    row.y /= divisor;
  }
};

// Integer elimination avoids rounding errors when midpoint rules form cycles.
const eliminate = (row: Equation, pivot: Equation, key: string) => {
  const a = pivot.terms.get(key)!;
  const b = row.terms.get(key)!;
  for (const [name, value] of row.terms) row.terms.set(name, value * a);
  for (const [name, value] of pivot.terms) {
    row.terms.set(name, (row.terms.get(name) ?? 0n) - b * value);
  }
  row.x = row.x * a - pivot.x * b;
  row.y = row.y * a - pivot.y * b;
  simplify(row);
};

export const solveConstraints = (key: string, locations: Locations): string => {
  const basis = new Map<string, Equation>();
  const addEquation = (terms: [string, bigint][], x = 0, y = 0) => {
    const row: Equation = { terms: new Map(), x: BigInt(x), y: BigInt(y) };
    for (const [name, coefficient] of terms) {
      row.terms.set(name, (row.terms.get(name) ?? 0n) + coefficient);
    }
    simplify(row);
    while (row.terms.size) {
      const first = [...row.terms.keys()].sort()[0];
      const pivot = basis.get(first);
      if (!pivot) {
        basis.set(first, row);
        return;
      }
      eliminate(row, pivot, first);
    }
    if (row.x !== 0n || row.y !== 0n) throw new Error("Conflicting location constraints");
  };

  for (const [id, instructions] of locations) {
    for (const { x, y, from, between } of instructions) {
      if (x !== null && y !== null) addEquation([[id, 1n]], x, y);
      if (from) addEquation([[id, 1n], [from.key, -1n]], from.x, from.y);
      if (between) addEquation([[id, 2n], [between[0], -1n], [between[1], -1n]]);
    }
  }

  // Keep the requested result as a separate variable while eliminating locations.
  // Unrelated components may remain underdetermined without affecting this result.
  const resultKey = "\0result";
  const query: Equation = { terms: new Map([[key, 1n], [resultKey, -1n]]), x: 0n, y: 0n };
  for (const name of [...basis.keys()].sort()) {
    if (query.terms.has(name)) eliminate(query, basis.get(name)!, name);
  }
  if (query.terms.size !== 1 || !query.terms.has(resultKey)) {
    throw new Error(`Unable to resolve location "${key}": insufficient constraints`);
  }
  const denominator = query.terms.get(resultKey)!;
  const format = (value: bigint) => value % denominator === 0n
    ? String(value / denominator)
    : String(Number(value) / Number(denominator));
  return `${format(query.x)},${format(query.y)}`;
};
