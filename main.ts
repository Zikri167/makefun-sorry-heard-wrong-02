import { mkdirSync, writeFileSync } from "node:fs";

const line = "Sorry. You said \"feed the cat,\" I heard \"free the cat.\" He's gone.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
