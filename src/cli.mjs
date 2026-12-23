#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const resolveScript = path.join(root, "skills", "picasso-taste", "scripts", "resolve-design.mjs");

function print(data) {
  process.stdout.write(`${JSON.stringify(data, null, 2)}\n`);
}

function fail(message) {
  console.error(JSON.stringify({ ok: false, error: message }, null, 2));
  process.exit(1);
}

function resolveDesign() {
  const result = spawnSync(process.execPath, [resolveScript], { encoding: "utf8" });
  if (result.status !== 0) {
    process.stderr.write(result.stderr || result.stdout);
    process.exit(result.status ?? 1);
  }
  return JSON.parse(result.stdout);
}

function doctor() {
  const issues = [];
  const required = [
    "skills/picasso-taste/SKILL.md",
    "skills/picasso-taste/references/anti-slop.md",
    "skills/picasso-taste/references/unslop.md",
    "skills/picasso-taste/references/frontend-craft.md",
    "skills/picasso-taste/references/interface-production.md",
    "skills/picasso-taste/references/inspiration-library.md",
    "skills/picasso-taste/references/ui-snippets-index.md",
    "skills/picasso-taste/references/svg-snippets-index.md",
    "skills/picasso-taste/scripts/resolve-design.mjs",
  ];
  for (const rel of required) {
    if (!fs.existsSync(path.join(root, rel))) issues.push(`missing ${rel}`);
  }
  let design = null;
  try {
    design = resolveDesign();
  } catch (error) {
    issues.push(error.message || String(error));
  }
  if (design) {
    const check = spawnSync(process.execPath, [path.join(design.root, "scripts", "design.mjs"), "doctor"], {
      encoding: "utf8",
    });
    if (check.status !== 0) {
      const detail = (check.stderr || check.stdout || "picassoDesign doctor failed").trim().split(/\r?\n/)[0];
      issues.push(`picassoDesign doctor failed: ${detail}`);
    }
  }
  const skill = fs.readFileSync(path.join(root, "skills", "picasso-taste", "SKILL.md"), "utf8");
  if (!skill.includes("--kind ui")) issues.push("Taste skill still searches snippets without --kind ui");
  if (!skill.includes("interface-production.md")) issues.push("Taste skill does not point at interface-production.md");
  if (!skill.includes("You are the worker") || !skill.includes("Write the working brief yourself")) {
    issues.push("Taste skill does not tell the model to write the brief");
  }
  return {
    ok: issues.length === 0,
    root,
    design: design?.root || null,
    issues,
  };
}

const cmd = process.argv[2] || "help";
if (cmd === "resolve") print(resolveDesign());
else if (cmd === "doctor") {
  const report = doctor();
  print(report);
  if (!report.ok) process.exit(1);
} else if (cmd === "search") {
  const design = resolveDesign();
  const result = spawnSync(
    process.execPath,
    [path.join(design.root, "scripts", "design.mjs"), "search", ...process.argv.slice(3)],
    { stdio: "inherit" }
  );
  process.exit(result.status ?? 1);
} else {
  print({
    commands: {
      doctor: "check Taste skill files and Design library",
      resolve: "print the picassoDesign root",
      search: "search Design: search \"food hero\" --kind inspiration --limit 6",
    },
  });
}
