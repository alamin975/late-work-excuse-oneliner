import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Late again? ExcuseLab turns traffic, a dead alarm and one rogue elevator into a polished, boss-ready excuse in seconds. Tap, copy, send—download now!";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
