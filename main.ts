import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Simmer pork bones, ginger, garlic and scallion whites for 8 hours until milky, season with soy, mirin, sesame oil and a spoon of miso, then pour over springy noodles topped with chashu, a jammy egg, nori, corn and scallion greens - slurp immediately while it steams.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
