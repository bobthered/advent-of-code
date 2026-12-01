type Block = number | "";

const convertDiskMapToBlocks = (diskMap: string) =>
  diskMap.split("").reduce((blocks: Block[], string, index) => {
    const numberOfRepeats = +string;
    const value = index % 2 === 0 ? Math.floor(index / 2) : "";
    for (let i = 0; i < numberOfRepeats; i++) {
      blocks.push(value);
    }
    return blocks;
  }, []);

const defragmentBlocks = (blocks: Block[]): number[] => {
  let leftPointer = 0;
  let rightPointer = blocks.length - 1;
  while (leftPointer < rightPointer) {
    if (blocks[leftPointer] !== "") {
      leftPointer++;
    }
    if (blocks[rightPointer] === "") {
      rightPointer--;
    }
    if (blocks[leftPointer] === "" && blocks[rightPointer] !== "") {
      [blocks[leftPointer], blocks[rightPointer]] = [
        blocks[rightPointer],
        blocks[leftPointer],
      ];
      leftPointer++;
      rightPointer--;
    }
  }
  const defragmentBlocks = blocks.filter((block) => block !== "");
  return defragmentBlocks;
};

export const partOne = (diskMap = "") => {
  const blocks = convertDiskMapToBlocks(diskMap);
  const defragmentedBlocks = defragmentBlocks(blocks);
  const checkSum = defragmentedBlocks.reduce(
    (total, value, index) => total + value * index,
    0
  );

  return checkSum;
};

export const partTwo = (diskMap = "") => {
  const files: { id: number; start: number; length: number }[] = [];
  const gaps: { start: number; length: number }[] = [];
  let position = 0;
  [...diskMap.trim()].forEach((digit, index) => {
    const length = Number(digit);
    if (index % 2 === 0) {
      if (length) files.push({ id: index / 2, start: position, length });
    } else if (length) {
      const previous = gaps[gaps.length - 1];
      if (previous && previous.start + previous.length === position) previous.length += length;
      else gaps.push({ start: position, length });
    }
    position += length;
  });

  for (let index = files.length - 1; index >= 0; index--) {
    const file = files[index];
    for (const gap of gaps) {
      if (gap.start >= file.start) break;
      if (gap.length < file.length) continue;
      file.start = gap.start;
      gap.start += file.length;
      gap.length -= file.length;
      // Vacated space is to the right of every remaining file.
      break;
    }
  }
  return files.reduce((sum, file) => sum + file.id *
    (file.length * file.start + file.length * (file.length - 1) / 2), 0);
};
