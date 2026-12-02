import { mkdirSync, writeFileSync } from "node:fs";

// Midnight Honey-Glaze Toast — one slice, four pantry staples, three minutes.
// The twist: the honey goes back into the pan, honey-side down, so it bubbles
// into a crackly caramel glaze instead of just sitting sweet on top.
const recipe = `Midnight Honey-Glaze Toast

One thick slice of white bread. Four pantry staples: salted butter, honey, ground cinnamon, flaky sea salt.

Melt a knob of butter in a pan over medium heat. Toast the bread until golden on both sides. Drizzle a spoonful of honey over the hot slice, then flip it honey-side down for ten seconds — the honey bubbles into a crackly caramel glaze. Lift it out, dust with cinnamon, and finish with a pinch of flaky salt.

Sweet, salty, buttery crunch. Three minutes, one pan, no skill needed.`;

// The sealed gate wants 1–600 characters of real text. Fail loudly here,
// in our own run, rather than shipping a file the scorer would refuse.
if (recipe.length < 1 || recipe.length > 600 || recipe.trim().length === 0) {
  throw new Error(`entry is ${recipe.length} characters, outside the 1-600 gate`);
}

// The grader hands us an empty, writable /output. Never remove the folder
// itself — only write the single entry file inside it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
