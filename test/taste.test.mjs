import test from "node:test";
import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {study,decisions} from "../skills/picasso-taste/scripts/study.mjs";
import {resolveRoot} from "../skills/picasso-taste/scripts/library.mjs";

const cli=fileURLToPath(new URL("../src/cli.mjs",import.meta.url));
const root=resolveRoot();

test("one request returns an actual control, source lines, review and test", {skip:!root},async()=>{
  const report=await study({look:"food hero",ui:"mobile menu",limit:1});
  assert.deepEqual(report.missing,[]);
  assert.ok(fs.existsSync(path.join(root,report.look[0].open)));
  const row=report.ui[0];
  assert.equal(row.verdict,"ADAPT");
  assert.match(row.test,/Escape/);
  const style=row.sources.find(s=>s.lines?.["rotate("]);
  assert.equal(report.receipt.next,style.file);
  assert.equal(report.receipt.owner,"taste");
  assert.equal(report.receipt.test,row.test);
  assert.equal(report.receipt.bill.rule,"o200k_base");
  assert.ok(report.receipt.bill.tokens>0);
  assert.equal(report.look[0].bill.tokens,2448);
  assert.equal((await study({look:"food hero",limit:1})).receipt.bill.tokens,2448);
  const line=fs.readFileSync(path.join(root,style.file),"utf8").split(/\r?\n/)[style.lines["rotate("]-1];
  assert.match(line,/rotate\(/);
});
test("rejects stay out of implementation choices", {skip:!root},async()=>{
  const report=await study({ui:"3d optical lens",limit:1});
  assert.ok(report.excluded[0].verdict.startsWith("REJECT"));
  assert.ok(!report.ui.some(r=>r.id===report.excluded[0].id));
  assert.equal((await study({ui:"zzdummyxx"})).missing[0].kind,"ui");
});
test("a shared noun alone cannot satisfy a specific interaction", {skip:!root},async()=>{
  const partial=await study({ui:"copy button",limit:1});
  assert.equal(partial.ui.length,0);
  assert.equal(partial.missing[0].query,"copy button");
  assert.ok(partial.excluded.some(r=>r.missingTerms?.includes("copy")));
  const studyOnly=await study({ui:"drag toggle",limit:1});
  assert.equal(studyOnly.ui.length,0);
  assert.equal(studyOnly.excluded[0].verdict,"STUDY-ONLY");
});
test("a CDN-only study can use URL sources without a clone",async t=>{
  t.mock.method(globalThis,"fetch",async url=>{
    assert.equal(url.searchParams.get("kind"),"ui");
    return Response.json({results:[{id:"snippet:ui:elastic-carousel",open:"https://example.test/menu",
      sources:["https://example.test/slide.js"]}]});
  });
  const row=(await study({ui:"elastic carousel"},null)).ui[0];
  assert.equal(row.verdict,"ADAPT");
  assert.equal(row.sources[0].file,"https://example.test/slide.js");
});
test("audit detects an unreachable action, broken menu, overflow and a footer gap",()=>{
  const html='<body style="margin:0;width:1600px"><button id="menu">Menu</button>' +
    '<button disabled id="pay">Pay</button><footer>End</footer><div style="height:1100px"></div></body>';
  const result=spawnSync(process.execPath,[cli,"audit","data:text/html,"+encodeURIComponent(html),
    "--footer","footer","--menu","#menu","--action","#pay","--timeout","1400"],{encoding:"utf8"});
  const report=JSON.parse(result.stdout);
  assert.equal(result.status,1);
  assert.equal(report.views?.length,2,result.stdout);
  const phone=report.views[0];
  assert.ok(phone.pageOverflowPx>0);
  assert.ok(phone.footerGapPx>0);
  assert.match(phone.issues.join(" "),/Enter/);
  assert.match(phone.issues.join(" "),/unreachable/);
});

test("lookups with missing subject words and unreviewed snippets stay out of studies", async t=>{
  t.mock.method(globalThis,"fetch",async url=>{
    const visual=url.searchParams.get("kind")==="inspiration";
    return Response.json({matches:1,results:[visual ?
      {id:"inspiration:hero",open:"https://example.test/hero",missingTerms:["lighthouse"]} :
      {id:"snippet:ui:unknown",open:"https://example.test/ui",sources:["https://example.test/source.js"]}]});
  });
  const report=await study({look:"lighthouse hero",ui:"unknown"},null);
  assert.deepEqual(report.look,[]);
  assert.deepEqual(report.ui,[]);
  assert.equal(report.receipt,null);
  assert.equal(report.excluded[0].verdict,"UNREVIEWED");
  assert.equal(report.missing.length,2);
});

test("each Design UI item has exactly one editorial decision", {skip:!root},()=>{
  const ids=JSON.parse(fs.readFileSync(path.join(root,"catalog","assets.json"),"utf8"))
    .filter(a=>a.id.startsWith("snippet:ui:")).map(a=>a.id.split(":").at(-1));
  assert.deepEqual([...decisions().keys()].sort(),ids.sort());
  assert.equal(decisions().get("masked-svg-loader-w-css").pattern,"SVG mask loader");
  assert.equal(decisions().get("noise-webgl-button-for-web").verdict,"REJECT");
});

test("a subject mismatch cannot become a chosen reference", {skip:!root},async()=>{
  const report=await study({look:"zzdummyxx hero",limit:1});
  assert.deepEqual(report.look,[]);
  assert.equal(report.missing[0].kind,"inspiration");
});
