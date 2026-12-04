import { txtParser } from "../utilities/txtParser.ts";

const dsString = txtParser(
  "C:/Proyectos/Advent-Of-Code-2026/Day 1/exampleDs.txt",
);

console.debug(dsString.split("\r\n"));
