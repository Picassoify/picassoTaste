#!/usr/bin/env node
import { resolveRoot, location } from "./library.mjs";

try {
  const root = resolveRoot();
  if (!root) throw new Error("Local Design not found. Set PICASSO_DESIGN or run node projectPicasso search for a CDN lookup.");
  console.log(JSON.stringify(location(root), null, 2));
} catch (error) {
  console.error(JSON.stringify({ok:false,error:error.message}));
  process.exitCode = 1;
}
