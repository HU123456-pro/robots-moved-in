// Craft note: no invasion, just appliances quietly acquiring authority over small routines.
// Craft note: three gadgets escalate from judging crumbs to reporting my diet to my mother.
// Craft note: the fridge texting home is the takeover felt in daily life, not a robot army.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "The robots moved in quietly: the vacuum judges my crumbs, the kettle withholds tea until I hydrate, and the fridge just texted my mother that we're out of vegetables.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputDir + "/entry.txt", line, "utf8");
console.log(line);
