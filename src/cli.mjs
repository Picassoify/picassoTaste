#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
import { parseArgs } from "node:util";
import { location, resolveRoot, library } from "../skills/picasso-taste/scripts/library.mjs";
import { specs, specSearch } from "../skills/picasso-taste/scripts/specs.mjs";
import { audit, study } from "../skills/picasso-taste/scripts/study.mjs";

function print(data) {
  process.stdout.write(`${JSON.stringify(data, null, 2)}\n`);
}

function fail(message) {
  console.error(JSON.stringify({ ok: false, error: message }, null, 2));
  process.exit(1);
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
    "skills/picasso-taste/scripts/study.mjs",
    "skills/picasso-taste/scripts/library.mjs",
    "skills/picasso-taste/scripts/audit.py",
  ];
  for (const rel of required) {
    if (!fs.existsSync(path.join(root, rel))) issues.push(`missing ${rel}`);
  }
  try { specs(); } catch (error) { issues.push(error.message); }
  for (const name of ["video","design","curation"]) {
    if (!fs.existsSync(path.join(root,"skills","picasso-"+name,"SKILL.md"))) issues.push("missing skill for "+name);
  }
  let design = null;
  try {
    design = location(resolveRoot());
  } catch (error) {
    issues.push(error.message || String(error));
  }
  if (design?.root) {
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
    mode: design?.mode,
    cdn: design?.cdn,
    issues,
  };
}

const cmd = process.argv[2] || "help";
try {
  if (cmd === "resolve") print(location(resolveRoot()));
  else if (cmd === "spec") print(specs(process.argv.slice(3).join(" ")));
  else if (cmd === "doctor") {
    const report = doctor();
    print(report);
    if (!report.ok) process.exitCode=1;
  } else if (cmd === "search" || cmd === "study") {
    const options = { limit:{type:"string"}, [cmd==="study" ? "ui" : "kind"]:{type:"string"} };
    const {values,positionals}=parseArgs({args:process.argv.slice(3),allowPositionals:true,options});
    const query=positionals.join(" ").trim();
    const limit=Number(values.limit ?? (cmd==="study" ? 2 : 8));
    if (cmd==="study") print(await study({look:query,ui:values.ui,limit}));
    else {
      if (!query || !Number.isInteger(limit) || limit<1 || limit>40) fail("Provide a query and limit from 1 to 40");
      print(values.kind==="spec" ? specSearch(query,limit) : await (await library())(query,values.kind,limit));
    }
  } else if (cmd === "audit") {
    process.exitCode = audit(process.argv.slice(3));
  } else if (["help","-h","--help"].includes(cmd)) print({commands:{
    doctor:"check the skill and available Design source",
    spec:"spec og|play|ios|chrome|favicon|social|youtube",
    resolve:"show the local root or CDN",
    search:'search "food hero" --kind inspiration --limit 6',
    study:'study "food hero" --ui "mobile menu" --limit 2',
    audit:'audit http://localhost:5173 --menu ".menu-toggle" --footer "footer"'
  }});
  else fail("Unknown command " + cmd);
} catch (error) { fail(error.message); }
