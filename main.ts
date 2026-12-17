// Frost patterns bloom across the glass while dawn gathers beyond the ridge.
import { mkdirSync, writeFileSync } from "node:fs";

// A tiny gavel for a very loud thread.
const verdict = "Official ruling: everyone is right, nobody gets their way, and this court is now adjourned for emergency snacks.";
const destination = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(destination, `${verdict}\n`, "utf8");
console.log(verdict);
