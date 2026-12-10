import { readFile } from "node:fs/promises";

function getRPosition(lowerLimit: number): number {
  let current = 0;
  let i = 1;

  do {
    current = i * 6;
    i++;
  } while (current < lowerLimit);

  return current;
}

function getOPosition(lowerLimit: number): number {
  let current = 0;
  let i = 0;

  do {
    current = i * 6 + 1;
    i++;
  } while (current < lowerLimit);

  return current;
}

function getYPosition(lowerLimit: number): number {
  let current = 0;
  let i = 0;

  do {
    current = i * 6 + 2;
    i++;
  } while (current < lowerLimit);

  return current;
}

function getGPosition(lowerLimit: number): number {
  let current = 0;
  let i = 0;

  do {
    current = i * 6 + 3;
    i++;
  } while (current < lowerLimit);

  return current;
}

function getBPosition(lowerLimit: number): number {
  let current = 0;
  let i = 0;

  do {
    current = i * 6 + 4;
    i++;
  } while (current < lowerLimit);

  return current;
}

function getVPosition(lowerLimit: number): number {
  let current = 0;
  let i = 0;

  do {
    current = i * 6 + 5;
    i++;
  } while (current < lowerLimit);

  return current;
}

export function traverseString(input: string): number {
  let pathLength = 0;
  let current = 0;
  let previous = "";

  for (const ch of input) {
    let next = 0;
    const lowerLimit = ch === previous ? current + 1 : current;

    switch (ch) {
      case "r":
        next = getRPosition(lowerLimit);
        break;
      case "o":
        next = getOPosition(lowerLimit);
        break;
      case "y":
        next = getYPosition(lowerLimit);
        break;
      case "g":
        next = getGPosition(lowerLimit);
        break;
      case "b":
        next = getBPosition(lowerLimit);
        break;
      case "v":
        next = getVPosition(lowerLimit);
        break;
      default:
        break;
    }

    console.log("ch:", ch);
    console.log("next: ", next);
    console.log("current: ", current);
    console.log();
    pathLength += next - current;
    current = next;
    previous = ch;
  }

  return pathLength;
}

export function orderInput(input: string): string {
  let occurence = new Map<string, number>();

  for (let ch of input) {
    addToMap(occurence, ch);
  }

  let orderedInput = "";

  const order = "rvbgyo";
  for (let ch of order) {
    const times = occurence.get(ch) ?? 0;

    for (let i = 0; i < times; i++) {
      orderedInput += ch;
    }
  }

  return orderedInput;
}

function addToMap(occurrences: Map<string, number>, l: string) {
  occurrences.set(l, (occurrences.get(l) ?? 0) + 1);
}
