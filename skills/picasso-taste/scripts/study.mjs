import fs from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { library, resolveRoot, CDN } from "./library.mjs";

// The editorial index is the source of truth. Never promote an unreviewed demo.
export function decisions() {
  const file = new URL("../references/ui-snippets-index.md",import.meta.url);
  const rows = new Map();
  for (const line of fs.readFileSync(file,"utf8").split(/\r?\n/)) {
    if (!line.startsWith("| `")) continue;
    const [,slug,pattern,verdict,notes] = line.split("|").map(x => x.trim());
    const id=slug.replaceAll("`","");
    if (rows.has(id)) throw new Error("Duplicate UI decision: "+id);
    if (notes) rows.set(id,{pattern,verdict,notes});
  }
  return rows;
}

function check(name) {
  if (/menu|navigation|hamburger/.test(name)) return "Open with the keyboard at 390 px. Check focus, scroll lock, Escape and focus return.";
  if (/toggle|switch|checkbox|radio/.test(name)) return "Activate the label and use Space. Verify the value, focus indicator and checked state agree.";
  if (/carousel|gallery|slider/.test(name)) return "Use keyboard and touch. Check the first and last item and confirm vertical scroll remains native.";
  if (/accordion|disclosure|faq/.test(name)) return "Toggle twice from the keyboard. Check aria-expanded, focus and the height of the longest answer.";
  if (/tabs/.test(name)) return "Traverse with arrow keys. Match tab selection to the visible panel and check focus order.";
  return "Reach the control by keyboard and touch. Test entry, activation and exit at narrow width.";
}

// Design identifies the implementation lines at catalog build time.
function sourceFile(root, file, lines) {
  if (!root) return {file,lines};
  const abs = path.resolve(file);
  if (!abs.startsWith(root + path.sep) || !fs.existsSync(abs) ||
      !fs.realpathSync.native(abs).startsWith(fs.realpathSync.native(root)+path.sep)) return null;
  const relative = path.relative(root,abs).split(path.sep).join("/");
  return {file:relative,lines};
}

export function audit(args) {
  const win = process.platform === "win32";
  const file = fileURLToPath(new URL("./audit.py", import.meta.url));
  const run = spawnSync(win ? "py" : "python3", [...(win ? ["-3"] : []), file, ...args], {stdio:"inherit"});
  if (run.error) throw run.error;
  return run.status ?? 1;
}

export async function study({look, ui, limit=2}, root=resolveRoot()) {
  if ((!look?.trim() && !ui?.trim()) || !Number.isInteger(limit) || limit<1 || limit>4)
    throw new Error('study "page subject" --ui "control" [--limit 1..4]. Supply a subject or control.');
  const find = await library(root);
  const [visual,controls] = await Promise.all([
    look ? find(look,"inspiration",Math.max(4,limit*2)) : null,
    ui ? find(ui,"ui",Math.max(6,limit*2)) : null,
  ]);
  const report = { source:root || CDN, missing:[] };
  const relative = file => root ? path.relative(root,file).split(path.sep).join("/") : file;
  if (visual) {
    report.look = visual.results.filter(row=>{
      if (!row.open || row.missingTerms?.length || row.verdict === "REJECT") return false;
      if (visual.matches == null) {
        const words=new Set([row.id,row.look,row.name,row.rel].join(" ").toLowerCase().match(/[\p{L}\p{N}+]+/gu));
        if ((look.toLowerCase().match(/[\p{L}\p{N}+]+/gu) || []).some(term=>!words.has(term))) return false;
      }
      if (!root) return true;
      const stat=fs.statSync(row.open,{throwIfNoEntry:false});
      return stat?.isFile() && stat.size>0 && fs.realpathSync.native(row.open).startsWith(fs.realpathSync.native(root)+path.sep);
    }).slice(0,limit).map(({id,open,look,use,avoid,verdict,bill})=>
      ({id,open:relative(open),look,use,avoid,verdict,bill}));
    if (!report.look.length) report.missing.push({kind:"inspiration",query:look});
  }
  if (controls) {
    const guide=decisions();
    const picks=[], skipped=[];
    for (const row of controls.results) {
      const slug = row.id.split(":").at(-1);
      const decision = guide.get(slug) || (row.verdict ? {verdict:row.verdict,pattern:row.look,notes:row.use || ""} : {verdict:"UNREVIEWED",pattern:row.look});
      if (!/^(USE|ADAPT)(?: |$)/.test(decision.verdict)) {
        skipped.push({id:row.id,verdict:decision.verdict,reason:decision.notes || "Missing Taste review"});
        continue;
      }
      if (/iOS theme only/i.test(decision.verdict) && !/ios|iphone|swift|apple/.test(ui.toLowerCase())) {
        skipped.push({id:row.id,verdict:decision.verdict,reason:"Theme-locked study. Ask for the iOS theme if that is the brief."});
        continue;
      }
      // Older CDN responses lack term coverage. Use literal words for multi-word requests there.
      const requested = ui.toLowerCase().match(/[\p{L}\p{N}+]+/gu) || [];
      const words = new Set([slug,row.look,decision.pattern].join(" ").toLowerCase().match(/[\p{L}\p{N}+]+/gu));
      const missing = row.missingTerms ?? (controls.matches == null && requested.length>1 ?
        requested.filter(word=>!words.has(word)) : []);
      if (missing.length) {
        skipped.push({id:row.id,reason:"Partial match",missingTerms:missing});
        continue;
      }
      const sources = (row.sources || []).map(file=>sourceFile(root,file,row.next===file ? row.lines : undefined)).filter(Boolean);
      if (!sources.length) {
        skipped.push({id:row.id,reason:"No source files available"});
        continue;
      }
      const evidence=sources.filter(item=>item.lines);
      const selected=evidence.length ? evidence : sources;
      const next=row.next && relative(row.next);
      const priced=selected.some(item=>item.file===next);
      picks.push({id:row.id,open:relative(row.open),...decision,avoid:row.avoid,sources:selected,
        next:priced ? next : selected[0].file,bill:priced ? row.bill : undefined,test:check(slug)});
      if (picks.length === limit) break;
    }
    report.ui=picks;
    if (skipped.length) report.excluded=skipped.slice(0,2);
    if (!picks.length) report.missing.push({kind:"ui",query:ui});
  }
  const pick=report.ui?.[0] || report.look?.[0];
  report.receipt=pick ? {owner:"taste",id:pick.id,verdict:pick.verdict,next:pick.next || pick.open,
    bill:pick.bill || {tokens:null,rule:"unavailable in this catalog"},
    steal:pick.notes || pick.use || pick.look,leave:pick.avoid || "Leave out demo styling.",
    test:pick.test || "Check hierarchy at phone and desktop widths."} : null;
  return report;
}
