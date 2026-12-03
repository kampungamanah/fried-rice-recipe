// Seriously Upgraded Fried Rice — entry for make.fun
// Writes one original recipe to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "GOCHUJANG-HONEY CHICKEN FRIED RICE, serves 2",
  "3 cups cold day-old jasmine rice.",
  "",
  "SAUCE: 1 tbsp gochujang, 1 tbsp honey, 2 tbsp soy sauce, 1 tsp sesame oil.",
  "PROTEIN: 200 g chicken thigh, diced, 1 tsp cornstarch, salt.",
  "VEG & EGG: 1 cup peas and carrots, 3 spring onions, 2 eggs beaten.",
  "AROMATICS: 4 garlic cloves sliced, 1 tbsp grated ginger, 1 chilli sliced.",
  "",
  "1. High heat, oil smoking. Fry garlic 30 sec till golden; set aside.",
  "2. Sear chicken 3 min undisturbed, toss 1 min. Remove.",
  "3. Scramble eggs 45 sec into ribbons. Remove.",
  "4. Oil, ginger, chilli, 20 sec. Add rice, press flat, char 90 sec. Toss, repeat.",
  "5. Sauce around the wok edge; toss 1 min. Fold in chicken, egg, veg; cook 2 min.",
  "6. Off heat: spring onions, crispy garlic, lime zest.",
  "",
  "VARIATIONS: Prawns 200 g, sear 90 sec a side. Veggie: smoked tofu + 1 egg.",
  "",
  "TIPS: (1) Cold day-old rice only, warm rice clumps. (2) Never crowd the wok; char in two batches. (3) Sauce on the hot wok wall, not the rice, so it caramelises.",
];

const text = lines.join("\n") + "\n";
// Gate guard: the sealed scorer accepts only 1–1000 chars of non-blank UTF-8.
if (text.length < 1 || text.length > 1000 || !text.trim()) {
  throw new Error(`entry length ${text.length} outside the 1–1000 gate`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`Wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
