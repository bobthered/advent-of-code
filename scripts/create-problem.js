import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline/promises";
import { updateYearIndex, updateRootIndex } from "./update-indexes.js";

const repositoryRoot = fileURLToPath(new URL("../", import.meta.url));

export async function nextDay(year, root = repositoryRoot) {
  const entries = await fs.readdir(path.join(root, String(year))).catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return [];
  });
  const days = entries.filter((entry) => /^\d+-/.test(entry)).map((entry) => parseInt(entry));
  return String(Math.max(0, ...days) + 1);
}

export async function createProblem({ year, day, title, root = repositoryRoot }) {
  year = String(year).trim();
  day = String(day).trim();
  title = String(title ?? "").trim();
  if (!/^\d{4}$/.test(year) || Number(year) < 2015) {
    throw new Error("Year must be a four-digit year from 2015 onward.");
  }
  if (!/^\d{1,2}$/.test(day) || Number(day) < 1 || Number(day) > 25) {
    throw new Error("Day must be a number from 1 to 25.");
  }
  day = String(Number(day));
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  if (!slug) throw new Error("Title must contain letters or numbers.");
  if (/[\r\n|\[\]<>]/.test(title)) throw new Error("Title must be plain text on one line.");

  const directory = `${day}-${slug}`;
  const yearRoot = path.join(root, year);
  const readmePath = path.join(yearRoot, "README.md");
  let readme;
  try {
    readme = await fs.readFile(readmePath, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
    readme = `# Advent of Code - ${year}\n\n| Day | Problem | Solution |\n| --- | --- | --- |\n`;
  }
  const entries = await fs.readdir(yearRoot).catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return [];
  });
  if (entries.some((entry) => new RegExp(`^0?${day}-`).test(entry)) ||
      new RegExp(`^\\|\\s*0?${day}\\s*\\|\\s*[^\\s|]`, "m").test(readme)) {
    throw new Error(`Day ${day} already exists for ${year}; existing work was left untouched.`);
  }

  const problemRoot = path.join(yearRoot, directory);
  await fs.mkdir(yearRoot, { recursive: true });
  await fs.mkdir(problemRoot);
  const templateRoot = fileURLToPath(new URL("../templates/puzzle/", import.meta.url));
  async function copyTemplate(source, destination) {
    for (const entry of await fs.readdir(source, { withFileTypes: true })) {
      const target = path.join(destination, entry.name);
      if (entry.isDirectory()) {
        await fs.mkdir(target);
        await copyTemplate(path.join(source, entry.name), target);
      } else {
        const content = await fs.readFile(path.join(source, entry.name), "utf8");
        const values = { YEAR: year, DAY: day, TITLE: title, DIRECTORY: directory };
        await fs.writeFile(target, content.replace(/\{\{(YEAR|DAY|TITLE|DIRECTORY)\}\}/g,
          (_, key) => values[key]), { flag: "wx" });
      }
    }
  }
  await copyTemplate(templateRoot, problemRoot);
  await updateYearIndex(year, root);
  await updateRootIndex(root);
  return problemRoot;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 1 && ["--help", "-h"].includes(args[0])) {
    console.log('Usage: npm run new -- [year] [day] "Puzzle Title"\nOmit all arguments for interactive prompts.');
    return;
  }
  const currentYear = String(new Date().getFullYear());
  let [year, day, title] = args;
  if (args.length === 1) {
    [year, day, title] = [currentYear, await nextDay(currentYear), args[0]];
  } else if (args.length === 2) {
    [year, day, title] = [currentYear, args[0], args[1]];
  } else if (args.length === 0) {
    const readline = createInterface({ input: process.stdin, output: process.stdout });
    try {
      year = (await readline.question(`What year is this for? (default="${currentYear}") `)) || currentYear;
      // Validate before using the year as a directory name.
      if (!/^\d{4}$/.test(year) || Number(year) < 2015) throw new Error("Invalid year.");
      const suggestedDay = await nextDay(year);
      day = (await readline.question(`What day is this for? (default="${suggestedDay}") `)) || suggestedDay;
      title = await readline.question("What is the title? ");
    } finally {
      readline.close();
    }
  } else if (args.length !== 3) {
    throw new Error('Usage: npm run new -- [year] [day] "Puzzle Title"');
  }
  const problem = await createProblem({ year, day, title });
  const relative = path.relative(repositoryRoot, problem).split(path.sep).join("/");
  console.log(`Created ${relative} with both parts.\nRun: npm run test:watch -- ${relative}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
