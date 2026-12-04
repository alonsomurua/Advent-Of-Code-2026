import { txtParser } from "../utilities/txtParser.ts";

const dsString = txtParser(
  "C:/Proyectos/Advent-Of-Code-2026/Day 1/exampleDs.txt",
);

const dsArray = dsString.split("\r\n");

const part1 = () => {
  let biggest = 0;
  let middle = 0;
  let lowest = 0;

  //get the biggest number
  for (const element of dsArray) {
    if (Number(element) > biggest) {
      biggest = Number(element);
    }
  }
  //second biggest
  for (const element of dsArray) {
    if (Number(element) > biggest) {
      biggest = Number(element);
    }
  }
};

part1();
