export const partOne = (input: string, passwordIncrease = 0) => {
  const components = input
    .trim()
    .replace(/^Seed:\s*/i, "")
    .split(/\r?\n?(?:Password start|Password length):\s*/i);

  const seed = components[0];
  const start = Number(components[1]) + passwordIncrease;
  const length = Number(components[2]);

  if (!seed || !Number.isSafeInteger(start) || start < 1 ||
      !Number.isSafeInteger(length) || length < 0 ||
      length > Number.MAX_SAFE_INTEGER - start + 1) {
    throw new Error("Expected a nonempty seed, a positive safe start, and a nonnegative safe length");
  }
  // With a one-character seed, every clipped source slice contains that character.
  if (seed.length === 1) return seed.repeat(length);

  const triangle = (n: number) => n * (n + 1) / 2;
  const characterAt = (position: number): string => {
    while (position >= seed.length) {
      const offset = position - seed.length;
      // Block k starts at seed.length + k(k-1)/2 and has length k.
      let block = Math.floor((Math.sqrt(1 + 8 * offset) - 1) / 2) + 1;
      // Correct any rounding at a triangular-number boundary.
      while (triangle(block - 1) > offset) block--;
      while (triangle(block) <= offset) block++;

      const offsetInBlock = offset - triangle(block - 1);
      // Reversing the source slice [k-1, 2k-2] maps its offset backwards.
      position = 2 * block - 2 - offsetInBlock;
    }
    return seed[position];
  };

  return Array.from({ length }, (_, index) => characterAt(start - 1 + index)).join("");
};
