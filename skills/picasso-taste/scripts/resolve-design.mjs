#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

function existsDir(p) {
  try {
    return fs.statSync(p).isDirectory();
  } catch {
    return false;
  }
}

function isDesignRoot(p) {
  return existsDir(p) && fs.existsSync(path.join(p, "catalog", "index.json"));
}

function fail(message) {
  console.error(JSON.stringify({ ok: false, error: message }, null, 2));
  process.exit(1);
}

function walkUp(start) {
  let dir = path.resolve(start);
  for (let i = 0; i < 10; i++) {
    if (isDesignRoot(dir)) return dir;
    const sibling = path.join(dir, "picassoDesign");
    if (isDesignRoot(sibling)) return sibling;
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return null;
}

if (process.env.PICASSO_DESIGN) {
  const env = path.resolve(process.env.PICASSO_DESIGN);
  if (!isDesignRoot(env)) fail(`Invalid PICASSO_DESIGN: ${env}`);
}

const skillDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tasteRoot = path.resolve(skillDir, "..", "..");

const candidates = [
  process.env.PICASSO_DESIGN,
  walkUp(process.cwd()),
  walkUp(tasteRoot),
  walkUp(skillDir),
].filter(Boolean);

const root = candidates.find((p) => isDesignRoot(path.resolve(p)));

if (!root) {
  fail("picassoDesign not found. Set PICASSO_DESIGN to the picassoDesign folder, or keep picassoTaste and picassoDesign as sibling folders.");
}

const resolved = path.resolve(root);
process.stdout.write(
  `${JSON.stringify(
    {
      ok: true,
      root: resolved,
      catalog: path.join(resolved, "catalog", "index.json"),
      doctor: `node "${path.join(resolved, "scripts", "design.mjs")}" doctor`,
      search: `node "${path.join(resolved, "scripts", "design.mjs")}" search "<query>" --limit 6`,
    },
    null,
    2
  )}\n`
);
