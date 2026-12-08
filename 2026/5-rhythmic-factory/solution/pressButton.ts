export const pressButton = (value: number, button: string): number => {
  button = button.replace(/[\[\]]/g, "");

  if (button === "bksp") return Number(value.toString().slice(0, -1));

  if (button === "oct") return Number(value.toString(8));

  if (button.includes("->")) {
    const [from, to] = button.split("->");
    return Number(value.toString().replaceAll(from, to));
  }

  if (button.includes("/")) return Math.floor(value / Number(button.slice(1)));

  if (button.includes("*")) return value * Number(button.slice(1));

  return Number(value.toString() + button);
};
