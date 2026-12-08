import { pressButton } from "./pressButton";

export const partOne = (input: string, maxPresses = 3, maxValue = Infinity) => {
  const buttons = input.trim().split(/\s+/);
  const availableNumbers = new Set<number>([0]);

  let currentNumbers = [0];

  for (let i = 0; i < maxPresses && currentNumbers.length > 0; i++) {
    const nextNumbers: number[] = [];

    for (const number of currentNumbers) {
      for (const button of buttons) {
        const value = pressButton(number, button);

        if (value > maxValue || availableNumbers.has(value)) continue;

        availableNumbers.add(value);
        nextNumbers.push(value);
      }
    }

    currentNumbers = nextNumbers;
  }

  return [...availableNumbers].reduce((total, number) => total + number, 0);
};
