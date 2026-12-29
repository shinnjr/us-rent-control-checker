#!/usr/bin/env node
import { checkRentCap } from "../src/index.mjs";

const args = process.argv.slice(2);
const opts = {};
for (let i = 0; i < args.length; i += 1) {
  const a = args[i];
  if (a === "--city") opts.city = args[++i];
  else if (a === "--state") opts.state = args[++i];
  else if (a === "--current") opts.currentRent = Number(args[++i]);
  else if (a === "--proposed") opts.proposedRent = Number(args[++i]);
  else if (a === "--cpi") opts.cpiPct = Number(args[++i]);
  else if (a === "-h" || a === "--help") {
    console.log("Usage: rent-cap --city \"Los Angeles\" --state CA [--current 2400] [--proposed 2700] [--cpi 3.2]");
    process.exit(0);
  }
}

if (!opts.city && !opts.state) {
  console.error("Provide --city and/or --state. Run with --help for usage.");
  process.exit(1);
}

const out = await checkRentCap(opts);
console.log(JSON.stringify(out, null, 2));
