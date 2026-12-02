// The Midnight Toast Recipe Contest — entry program (Node 22 stdlib only).
// Writes the exact recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to ./output when the variable is unset).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Midnight Honey-Soy Butter Toast

One thick slice of white bread, toasted golden and crackling at the edges.

While it steams, spread on 1 tablespoon salted butter so it melts into every crumb. Stir 1 teaspoon honey with 1/2 teaspoon soy sauce and drizzle the glossy sweet-salty ribbon over the top. Finish with a pinch of toasted sesame seeds for crunch.

Sweet, salty, buttery, faintly caramel — warm, a little bit naughty, and gone in four bites. No pan, no mess, two minutes flat.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
