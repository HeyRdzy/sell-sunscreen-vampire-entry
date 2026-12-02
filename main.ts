import { mkdirSync, writeFileSync } from "node:fs";

// The one line that gets a vampire to buy sunscreen.
const entry =
  "Six centuries of midnight, and your kid's soccer game is at noon — SPF 50, because 'Dad's allergic to the sun' only works until age six.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
