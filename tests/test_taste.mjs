import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const cli = path.join(root, "src", "cli.mjs");

function run(args, env = {}) {
  return spawnSync(process.execPath, [cli, ...args], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, ...env },
  });
}

test("doctor passes", () => {
  const result = run(["doctor"]);
  assert.equal(result.status, 0, result.stderr + result.stdout);
  const payload = JSON.parse(result.stdout);
  assert.equal(payload.ok, true);
  assert.equal(path.basename(payload.design), "picassoDesign");
});

test("resolve prints Design root", () => {
  const result = run(["resolve"]);
  assert.equal(result.status, 0, result.stderr);
  const payload = JSON.parse(result.stdout);
  assert.equal(payload.ok, true);
  assert.ok(fs.existsSync(payload.catalog));
});

test("search uses Design ui kind", () => {
  const result = run(["search", "tabs", "--kind", "ui", "--limit", "3"]);
  assert.equal(result.status, 0, result.stderr);
  const payload = JSON.parse(result.stdout);
  assert.ok(payload.results.every((row) => row.kind === "ui"));
});

test("search finds inspiration through Taste", () => {
  const result = run(["search", "saas hero", "--kind", "inspiration", "--limit", "4"]);
  assert.equal(result.status, 0, result.stderr);
  const payload = JSON.parse(result.stdout);
  assert.ok(payload.results.some((row) => row.rel.includes("saas") || /hero/i.test(row.description)));
});

test("invalid PICASSO_DESIGN fails", () => {
  const result = run(["resolve"], { PICASSO_DESIGN: path.join(root, "missing-design") });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Invalid PICASSO_DESIGN/);
});

test("skill and indexes stay current", () => {
  const skill = fs.readFileSync(path.join(root, "skills", "picasso-taste", "SKILL.md"), "utf8");
  const ui = fs.readFileSync(path.join(root, "skills", "picasso-taste", "references", "ui-snippets-index.md"), "utf8");
  const svg = fs.readFileSync(path.join(root, "skills", "picasso-taste", "references", "svg-snippets-index.md"), "utf8");
  assert.match(skill, /--kind ui/);
  assert.match(skill, /interface-production\.md/);
  assert.match(ui, /all 100/);
  assert.match(svg, /back2school-svg-animation-w-anime-js/);
  assert.doesNotMatch(skill, /C:\\\\Users\\\\lifa2/);
  const production = fs.readFileSync(path.join(root, "skills", "picasso-taste", "references", "interface-production.md"), "utf8");
  assert.match(production, /footer bottom/);
  assert.match(production, /position: fixed/);
});
