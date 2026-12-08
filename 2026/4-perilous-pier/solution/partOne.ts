export const partOne = (input: string) => {
  const barcodes = input.trim().split(/\r?\n/);

  let totalInstructions = 0;

  for (const barcode of barcodes) {
    for (let d = 1; d <= barcode.length; d++) {
      const instructions: string[] = [];
      let isValid = true;

      for (let i = 0; i < barcode.length; i++) {
        const color = barcode[i];

        if (color === "?") continue;

        const position = i % d;

        if (instructions[position] && instructions[position] !== color) {
          isValid = false;
          break;
        }

        instructions[position] = color;
      }

      if (isValid) {
        totalInstructions += d;
        break;
      }
    }
  }

  return totalInstructions;
};
