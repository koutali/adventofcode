import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";

export async function parse(fileName: string): Promise<Map<number, number>> {
  const occurrences = new Map<number, number>();
  const input = createReadStream(fileName);
  const lines = createInterface({
    input,
    crlfDelay: Infinity,
  });

  for await (const line of lines) {
    const l = Number(line);
    addToMap(occurrences, l);
  }

  return occurrences;
}

export function addToMap(occurrences: Map<number, number>, l: number) {
  occurrences.set(l, (occurrences.get(l) ?? 0) + 1);
}

export function multiplyTopThree(occurrences: Map<number, number>): number {
  const topThree = [...occurrences].sort((a, b) => b[1] - a[1]).slice(0, 3);

  let result = 1;
  for (const [key] of topThree) {
    result *= key;
  }
  return result;
}

export function multiplyBottomThree(occurrences: Map<number, number>): number {
  const bottomThree = [...occurrences].sort((a, b) => a[1] - b[1]).slice(0, 3);

  let result = 1;
  for (const [key] of bottomThree) {
    result *= key;
  }
  return result;
}

export async function solveTopThree(fileName: string): Promise<number> {
  // parse the file as a map with occurences
  const occurrences = await parse(fileName);
  return multiplyTopThree(occurrences);
}

export async function solveBottomThree(fileName: string): Promise<number> {
  // parse the file as a map with occurences
  const occurrences = await parse(fileName);
  return multiplyBottomThree(occurrences);
}
