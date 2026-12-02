import { mkdirSync, writeFileSync } from "node:fs";

// The one line that gets a vampire to buy sunscreen.
const entry =
  "Your kid’s soccer game is at noon, and you’re a vampire dad out of excuses — he turned seven. SPF 50 lies for you now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
