import { writeFileSync as stash } from "node:fs";
const line = "$97,420 by Friday, because my barber just asked if he should buy, " + "and history says the top is always one haircut away.";
stash("/output/entry.txt", line);
console.log("friday call:", line);
