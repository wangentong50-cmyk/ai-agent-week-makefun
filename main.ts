import * as fs from "node:fs";
const line = "Monday I planned the week. Tuesday I replanned it. By Friday I'd written 4,000 lines, deleted 3,999, and called it growth.";
fs.mkdirSync("/output", {recursive:true});
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
