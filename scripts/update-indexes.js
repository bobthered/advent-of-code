import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const repositoryRoot = fileURLToPath(new URL("../", import.meta.url));

export async function updateRootIndex(root = repositoryRoot) {
  const readmePath = path.join(root, "README.md");
  let content;
  try {
    content = await fs.readFile(readmePath, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    return;
  }
  const entries = await fs.readdir(root, { withFileTypes: true });
  const years = entries.filter((entry) => entry.isDirectory() && /^\d{4}$/.test(entry.name))
    .map((entry) => entry.name).sort().reverse();
  const links = years.map((year) => `- [${year}](./${year}/README.md)`).join("\n");
  content = content.replace(/## Years\r?\n[\s\S]*?(?=\r?\n## |$)/, `## Years\n\n${links}\n`);
  await fs.writeFile(readmePath, content);
}

export async function updateYearIndex(year, root = repositoryRoot) {
  const yearRoot = path.join(root, String(year));
  const entries = await fs.readdir(yearRoot, { withFileTypes: true });
  const puzzles = entries.filter((entry) => entry.isDirectory() && /^\d+-/.test(entry.name))
    .sort((a, b) => parseInt(a.name) - parseInt(b.name));
  const rows = [];
  for (const { name } of puzzles) {
    const puzzleRoot = path.join(yearRoot, name);
    const files = await fs.readdir(puzzleRoot);
    if (!files.includes("README.md")) continue;
    const readme = await fs.readFile(path.join(puzzleRoot, "README.md"), "utf8");
    const title = (readme.match(/^#\s+(?:Day\s+)?\d+\s*[-:]\s*(.+)/m)?.[1]
      ?? readme.match(/--- Day \d+: (.*?) ---/)?.[1]
      ?? readme.match(/^#\s+(.+)/m)?.[1]
      ?? name.replace(/^\d+-/, "")).replace(/\|/g, "\\|");
    let code;
    if (files.includes("solution")) {
      code = `[Part One](./${name}/solution/partOne.ts) · [Part Two](./${name}/solution/partTwo.ts)`;
    } else if (files.includes("visibleTreeCount.ts")) {
      code = `[Part One](./${name}/visibleTreeCount.ts) · [Part Two](./${name}/scenicScore.ts)`;
    } else {
      const solution = files.find((file) => /^solution\.(ts|js)$/.test(file));
      code = solution ? `[Solution](./${name}/${solution})` : "—";
    }
    const test = files.find((file) => /^index\.test\.(ts|js)$/.test(file));
    rows.push(`| ${parseInt(name)} | [${title}](./${name}/README.md) | ${code} | ${test ? `[Tests](./${name}/${test})` : "—"} |`);
  }
  const content = `# Advent of Code - ${year}\n\n[All years](../README.md) · [Event](https://adventofcode.com/${year})\n\n` +
    `Only started puzzles are listed. Links show available code, not completion status.\n\n` +
    `| Day | Puzzle | Code | Tests |\n| --- | --- | --- | --- |\n${rows.length ? rows.join("\n") + "\n" : ""}`;
  await fs.writeFile(path.join(yearRoot, "README.md"), content);
}

export async function updateIndexes(root = repositoryRoot) {
  const entries = await fs.readdir(root, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory() && /^\d{4}$/.test(entry.name)) await updateYearIndex(entry.name, root);
  }
  await updateRootIndex(root);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  updateIndexes().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
