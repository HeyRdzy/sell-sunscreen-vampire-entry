import { mkdirSync, writeFileSync } from "node:fs";

// The one line that gets a vampire to buy sunscreen.
const entry =
  "Your kid's soccer game is at noon. SPF 50 — 'Dad's allergic to the sun' only works until age six, and he's seven now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
