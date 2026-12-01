import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { test, afterEach } from "vitest";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { createProblem, nextDay } from "./create-problem.js";

const cleanups = [];
afterEach(async () => {
  for (const cleanup of cleanups.splice(0)) await cleanup();
});

async function fixture() {
  // Stay beneath the repository so generated suites can resolve its Vitest dependency.
  const temporaryRoot = fileURLToPath(new URL("../.working/", import.meta.url));
  await fs.mkdir(temporaryRoot, { recursive: true });
  const root = await fs.mkdtemp(path.join(temporaryRoot, "scaffold-test-"));
  cleanups.push(() => {
    assert.equal(path.dirname(root), path.resolve(temporaryRoot));
    return fs.rm(root, { recursive: true, force: true });
  });
  return root;
}

test("creates a new year with complete, importable puzzle files", async () => {
  const root = await fixture();
  await fs.writeFile(path.join(root, "README.md"), "# Advent of Code\n\n## Years\n\n## Workflow\n\nKeep these notes.\n");
  const problem = await createProblem({ root, year: 2026, day: "01", title: "Santa's Workshop!" });
  const rootReadme = await fs.readFile(path.join(root, "README.md"), "utf8");
  assert.match(rootReadme, /\[2026\]\(\.\/2026\/README.md\)/);
  assert.match(rootReadme, /Keep these notes/);
  assert.equal(path.basename(problem), "1-santa-s-workshop");
  const readme = await fs.readFile(path.join(root, "2026/README.md"), "utf8");
  for (const match of readme.matchAll(/\]\(\.\/([^)]*)\)/g)) {
    await fs.access(path.join(root, "2026", match[1]));
  }
  await fs.access(path.join(problem, "inputs/input.txt"));
  await fs.access(path.join(problem, "solution/index.ts"));
  const tests = await fs.readFile(path.join(problem, "index.test.ts"), "utf8");
  assert.equal((tests.match(/it\.todo\(/g) || []).length, 3);

  // Run the generated suite through the repository's actual Vitest installation.
  const vitest = fileURLToPath(new URL("../node_modules/vitest/vitest.mjs", import.meta.url));
  const result = spawnSync(process.execPath, [vitest, "run", "--root", root, "--maxWorkers=1"], {
    encoding: "utf8",
    timeout: 30000,
  });
  assert.equal(result.status, 1, result.stdout + result.stderr);
  assert.match(result.stdout + result.stderr, /Part One is not implemented/);
  // Once the first part is implemented, its example runs while later tests stay pending.
  await fs.writeFile(path.join(problem, "solution/partOne.ts"), "export const partOne = () => 0;\n");
  const implemented = spawnSync(process.execPath, [vitest, "run", "--root", root, "--maxWorkers=1"], {
    encoding: "utf8",
    timeout: 30000,
  });
  assert.equal(implemented.status, 0, implemented.stdout + implemented.stderr);
  assert.match(implemented.stdout, /1 passed/);
  assert.match(implemented.stdout, /3 (?:skipped|todo)/);
});

test("adds days in order and refuses to overwrite an existing day", async () => {
  const root = await fixture();
  assert.equal(await nextDay(2026, root), "1");
  await createProblem({ root, year: 2026, day: 3, title: "Third" });
  assert.equal(await nextDay(2026, root), "4");
  const first = await createProblem({ root, year: 2026, day: 1, title: "First" });
  const readmePath = path.join(root, "2026/README.md");
  const before = await fs.readFile(readmePath, "utf8");
  assert.ok(before.indexOf("| 1 |") < before.indexOf("| 3 |"));
  await fs.writeFile(path.join(first, "inputs/input.txt"), "my existing input");
  await assert.rejects(createProblem({ root, year: 2026, day: 1, title: "Different" }), /already exists/);
  assert.equal(await fs.readFile(readmePath, "utf8"), before);
  assert.equal(await fs.readFile(path.join(first, "inputs/input.txt"), "utf8"), "my existing input");
});

test("rejects invalid inputs before creating files", async () => {
  const root = await fixture();
  for (const invalid of [
    { year: "../2026" }, { year: 2014 }, { day: 0 }, { day: 26 },
    { day: "../1" }, { title: "" }, { title: "!!!" }, { title: "Bad | Title" },
  ]) {
    await assert.rejects(createProblem({ root, year: 2026, day: 1, title: "First", ...invalid }));
  }
  assert.deepEqual(await fs.readdir(root), []);
});

test("all year index links point to existing files", async () => {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const years = (await fs.readdir(root)).filter((entry) => /^\d{4}$/.test(entry));
  for (const year of years) {
    const index = await fs.readFile(path.join(root, year, "README.md"), "utf8");
    for (const match of index.matchAll(/\]\((\.[^)]*)\)/g)) {
      await fs.access(path.resolve(root, year, match[1]));
    }
  }
});
