import fs from "node:fs";

let ds = "";

try {
  ds = fs.readFileSync("Day 1/exampleDs.txt", "utf8");
} catch (error) {
  console.error(error);
}

console.debug(ds);
