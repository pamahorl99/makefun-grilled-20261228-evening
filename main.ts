// One-Line Recipe for the Perfect Grilled Cheese Sandwich
// make.fun bounty entry: writes one complete, cookable sentence to /output/entry.txt
// Bread, cheese blend with amounts, fat on the outside, low-and-slow timing,
// and one memorable repeatable trick are all packed into a single sentence.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Spread thin mayo outside two sourdough slices, dust with grated Parmesan for a lacy crust, fill with 60g grated sharp cheddar and 40g Gruyère, and cook low 3 minutes per side until deeply golden.";

if (!line.trim() || line.length > 200) {
  throw new Error(`Invalid entry length: ${line.length}`);
}
if ((line.match(/[.!?]/g) || []).length !== 1 || !line.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(line);
console.log(line.length);
