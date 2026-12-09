export const partOne = (input: string) => {
  const components = input
    .trim()
    .replace(/^Seed:\s*/i, "")
    .split(/\r?\n?(?:Password start|Password length):\s*/i);

  const seed = components[0];
  const start = Number(components[1]);
  const length = Number(components[2]);

  let startIndex = 0;
  let substringLength = 1;
  let string = seed;

  while (string.length < start + length) {
    const append = string.substring(startIndex, startIndex + substringLength);
    string = string + append.split("").reverse().join("");

    startIndex++;
    substringLength++;
  }

  return string.substring(start - 1, start + length - 1);
};
