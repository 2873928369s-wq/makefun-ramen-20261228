import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Simmer pork bones, ginger and garlic 8h till milky; season with soy, miso, mirin, sesame and chili oil; pour over noodles with chashu, jammy egg, nori and scallions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe + "\n");
console.log(recipe);
