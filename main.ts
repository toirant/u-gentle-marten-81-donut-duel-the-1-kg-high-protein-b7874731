// Donut Duel — the entrypoint for make.fun's 1 kg high-protein donut recipe.
// Node 22, standard library only. It writes the complete recipe to
// /output/entry.txt, the one text the judge reads. The gate needs UTF-8
// text of 1 to 1000 characters, so the program checks the length and
// refuses to write anything out of range instead of handing in a text
// the gate would reject.
//
// The output directory itself is never removed: the grader mounts it and
// runs this as an unprivileged user, so deleting it would fail the run.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Baker's percentages on 1 kg flour (100%): milk 48%, eggs 20% (68%
// hydration in total — right for an enriched dough from strong flour),
// sugar 12%, instant yeast 1.1%, butter 8%, salt 1.6%. The dough weighs
// about 1.9 kg, which cuts into 30 donuts of about 63 g each.
const recipe = `1 KG HIGH-PROTEIN DONUTS
Pillowy, crisp, never greasy; makes 30.

INGREDIENTS
1 kg high-protein flour, 480 ml milk (35C), 11 g instant yeast, 120 g sugar, 4 eggs (200 g), 80 g butter, 16 g salt, 2 tsp vanilla, oil to fry.

1. Whisk milk, yeast, 1 tbsp sugar; rest 5 min until foamy.
2. Mix flour, sugar, salt; add yeast mix, eggs, vanilla; knead 10-12 min until smooth.
3. Work in butter 3-4 min until glossy.
4. Cover; rise 60-90 min until doubled.
5. Roll 1.5 cm thick; cut 8 cm rings; rest 30-45 min until puffy.
6. Fry 175-180C, 60-90 sec a side, until deep golden; drain on a rack.

TOPPINGS
Vanilla glaze: dip warm donuts in 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla.
Cinnamon sugar: toss hot donuts in 100 g sugar + 2 tsp cinnamon.

FAIL-PROOF TIPS
1. Hold oil 175-180C: cooler turns greasy; hotter burns outside, raw inside.
2. Fry 3-4 at a time: crowding cools the oil and flattens the rise.
3. Fry soon after the second rise: over-proofed donuts collapse and drink oil. Eat today.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const chars = [...recipe].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt would be ${chars} characters; the gate needs 1 to 1000`);
}

writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');

// Read it back and confirm the file on disk is exactly what was meant:
// a truncated or re-encoded write must fail loudly here, not at the gate.
const written = readFileSync(join(outDir, 'entry.txt'), 'utf8');
if (written !== recipe) {
  throw new Error('entry.txt on disk does not match the recipe text');
}
console.log(`wrote entry.txt (${chars} characters) to ${outDir}`);
