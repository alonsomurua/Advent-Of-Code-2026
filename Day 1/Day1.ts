import { txtParser } from "../utilities/txtParser.ts";

// const dsString = txtParser(
//   "C:/Proyectos/Advent-Of-Code-2026/Day 1/exampleDs.txt",
// );

const dsString = txtParser("C:/Proyectos/Advent-Of-Code-2026/Day 1/day1Ds.txt");

const dsArray = dsString.split("\r\n");

let dsArrayNumbers = [];

//Convert to array of numbers
for (const element of dsArray) {
  dsArrayNumbers.push(Number(element));
}

//Sort array
dsArrayNumbers = dsArrayNumbers.sort();
//array to keep track of numbers already counted
const checkedElements: Array<number> = [];
//array to contain element and amount of repetitions
const numberRepetitions = [];

for (const element of dsArrayNumbers) {
  //only count if number has to been checked yet
  if (checkedElements.filter((n) => n === element).length === 0) {
    const repetitions = dsArrayNumbers.filter((n) => n === element).length;
    numberRepetitions.push({ element, repetitions });
    checkedElements.push(element);
  }
}
//sort from highest to lowest
const sortedNumberRepetitionsDesc = numberRepetitions.toSorted(
  (a, b) => b.repetitions - a.repetitions,
);

//Sort from lowest to highest
const sortedNumberRepetitionsAsc = numberRepetitions.toSorted(
  (a, b) => a.repetitions - b.repetitions,
);

//multiply top 3 most repeated numbers
const resultPart1 =
  sortedNumberRepetitionsDesc[0]!.element *
  sortedNumberRepetitionsDesc[1]!.element *
  sortedNumberRepetitionsDesc[2]!.element;

const resultPart2 =
  sortedNumberRepetitionsAsc[0]!.element *
  sortedNumberRepetitionsAsc[1]!.element *
  sortedNumberRepetitionsAsc[2]!.element;

console.debug(
  "Multiplication of the top 3 most repeated numbers in the set: " +
    resultPart1,
);

console.debug(
  "Multiplication of the top 3 least repeated numbers in the set: " +
    resultPart2,
);
