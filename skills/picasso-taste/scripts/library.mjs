import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnSync } from "node:child_process";

export const CDN = (process.env.PICASSO_DESIGN_CDN || "https://picasso-design.nic-58f.workers.dev").replace(/\/$/, "");
const home = path.dirname(fileURLToPath(import.meta.url));
const valid = dir => fs.existsSync(path.join(dir, "catalog", "assets.json")) &&
  fs.existsSync(path.join(dir, "scripts", "design.mjs"));

export function resolveRoot() {
  if (process.env.PICASSO_DESIGN) {
    const dir = path.resolve(process.env.PICASSO_DESIGN);
    if (!valid(dir)) throw new Error("Invalid PICASSO_DESIGN: " + dir);
    return dir;
  }
  for (let dir of [process.cwd(), home]) {
    for (let i=0; i<10; i++) {
      const sibling = path.join(dir, "picassoDesign");
      if (valid(sibling)) return sibling;
      if (valid(dir)) return dir;
      if (dir === path.dirname(dir)) break;
      dir = path.dirname(dir);
    }
  }
  return null;
}

export function location(root) {
  if (!root) return { ok: true, root: null, cdn: CDN, mode: "cdn" };
  const tool = path.join(root, "scripts", "design.mjs");
  return { ok: true, mode: "local", root, catalog: path.join(root, "catalog", "index.json"),
    doctor: 'node "' + tool + '" doctor', search: 'node "' + tool + '" search "<query>" --limit 6' };
}

export async function library(root = resolveRoot()) {
  const module = root && path.join(root, "scripts", "catalog.mjs");
  if (module && fs.existsSync(module)) return (await import(pathToFileURL(module).href)).openCatalog(root);
  return async (query,kind,limit) => {
    if (root) {
      const args = [path.join(root, "scripts", "design.mjs"), "search", query, "--limit", String(limit)];
      if (kind) args.push("--kind", kind);
      const result = spawnSync(process.execPath,args,{encoding:"utf8"});
      if (result.status !== 0) throw new Error(result.stderr || "Design search failed");
      return JSON.parse(result.stdout);
    }
    const url = new URL("/search",CDN);
    url.searchParams.set("q",query);
    if (kind) url.searchParams.set("kind",kind);
    url.searchParams.set("limit",String(limit));
    const response = await fetch(url,{signal:AbortSignal.timeout(6500)});
    if (!response.ok) throw new Error("Design search returned HTTP " + response.status);
    const data = await response.json();
    if (!Array.isArray(data.results)) throw new Error("Missing Design results");
    return data;
  };
}
