import assert from "node:assert/strict";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

import {
  addToMap,
  multiplyBottomThree,
  multiplyTopThree,
  parse,
  solveBottomThree,
  solveTopThree,
} from "./day01.ts";

import { describe, expect, it } from "vitest";

describe("day 01", () => {
  it("finds the three most frequent values", () => {
    let input = new Map<number, number>();

    addToMap(input, 57);
    addToMap(input, 57);
    addToMap(input, 55);
    addToMap(input, 57);
    addToMap(input, 76);
    addToMap(input, 78);
    addToMap(input, 57);
    addToMap(input, 45);
    addToMap(input, 43);
    addToMap(input, 78);
    addToMap(input, 43);
    addToMap(input, 76);
    addToMap(input, 43);
    addToMap(input, 78);
    addToMap(input, 57);
    addToMap(input, 45);
    addToMap(input, 57);
    addToMap(input, 76);
    addToMap(input, 43);
    addToMap(input, 43);
    addToMap(input, 76);

    expect(multiplyTopThree(input)).toBe(186276);
  });

  it("finds the three most frequent values", () => {
    let input = new Map<number, number>();

    addToMap(input, 57);
    addToMap(input, 57);
    addToMap(input, 55);
    addToMap(input, 57);
    addToMap(input, 76);
    addToMap(input, 78);
    addToMap(input, 57);
    addToMap(input, 45);
    addToMap(input, 43);
    addToMap(input, 78);
    addToMap(input, 43);
    addToMap(input, 76);
    addToMap(input, 43);
    addToMap(input, 78);
    addToMap(input, 57);
    addToMap(input, 45);
    addToMap(input, 57);
    addToMap(input, 76);
    addToMap(input, 43);
    addToMap(input, 43);
    addToMap(input, 76);

    expect(multiplyBottomThree(input)).toBe(193050);
  });

  it("actual input top three", async () => {
    console.log(await solveTopThree("./src/day01.txt"));
  });

  it("actual input bottom three", async () => {
    console.log(await solveBottomThree("./src/day01.txt"));
  });
});
