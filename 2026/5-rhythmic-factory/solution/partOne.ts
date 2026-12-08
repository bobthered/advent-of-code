import { pressButton } from "./pressButton";

export const partOne = (input: string) => {
  const availableNumbers: Set<number> = new Set();
  const buttons = input.split(/\s/);

  const getButtonsNumber = (buttons: string[]) =>
    buttons.reduce((total, button) => pressButton(total, button), 0);

  for (let i = 0; i < buttons.length; i++) {
    const button1 = buttons[i];
    const value = getButtonsNumber([button1]);

    availableNumbers.add(value);

    for (let j = 0; j < buttons.length; j++) {
      const button2 = buttons[j];
      const value = getButtonsNumber([button1, button2]);

      availableNumbers.add(value);

      for (let k = 0; k < buttons.length; k++) {
        const button3 = buttons[k];
        const value = getButtonsNumber([button1, button2, button3]);

        availableNumbers.add(value);
      }
    }
  }

  return [...availableNumbers].reduce((total, number) => total + number, 0);
};
