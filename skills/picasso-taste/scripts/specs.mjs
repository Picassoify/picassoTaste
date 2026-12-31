import fs from "node:fs";
import {createHash} from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("../specs/", import.meta.url));
const read = name => JSON.parse(fs.readFileSync(path.join(dir,name),"utf8"));

function matching(key) {
  const files = fs.readdirSync(dir).filter(f => f.endsWith(".json") && f !== "exports.json").sort();
  const normalized = key.toLowerCase().trim().replace(/\.json$/, "").replace(/\s+/g,"-");
  const aliases = read("exports.json").aliases;
  const name = Object.hasOwn(aliases,normalized) ? aliases[normalized] : normalized;
  if (files.includes(name+".json")) return [name+".json"];
  const prefix = files.filter(f => f.startsWith(name));
  return prefix.length || name.length < 4 ? prefix : files.filter(f => f.slice(0,-5).includes(name));
}

export function specs(key="") {
  const files = matching(key);
  if (!files.length) throw new Error("No Taste spec matched: "+key);
  return files.map(file=>({file, abs:path.join(dir,file), spec:read(file)}));
}

export function specSearch(query="", limit=8) {
  const files=matching(query);
  const results=files.slice(0,limit).map(name=>{
    const open=path.join(dir,name);
    const text=fs.readFileSync(open,"utf8").replaceAll("\r\n","\n");
    const bill={tokens:Math.ceil(text.length/4),rule:"estimate: 4 characters per token",
      hash:createHash("sha256").update(text).digest("hex").slice(0,20)};
    return {id:"spec:"+name.slice(0,-5),kind:"spec",name,path:open,open,rel:"specs/"+name,owner:"taste",bill};
  });
  const pick=results[0];
  const receipt=pick ? {owner:"taste",id:pick.id,next:pick.open,bill:pick.bill,
    steal:"Use the target platform dimensions.",leave:"Skip unrelated export formats.",
    test:"Check the verification date and platform source before submission."} : null;
  return {query,kind:"spec",count:results.length,matches:files.length,results,receipt};
}
