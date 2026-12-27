import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Simmer pork bones, ginger and garlic 8h till milky; season with soy, miso, mirin and sesame oil; pour over noodles with chashu, jammy egg, nori and scallions.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
