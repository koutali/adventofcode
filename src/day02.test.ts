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
import { traverseString } from "./day02.ts";

describe("day 02", () => {
  it("obbvb", () => {
    const input = "obbvb";

    expect(traverseString(input)).toBe(16);
  });

  it("roygbv", () => {
    const input = "roygbv";

    expect(traverseString(input)).toBe(11);
  });

  it("vbgyor", () => {
    const input = "vbgyor";

    expect(traverseString(input)).toBe(30);
  });

  it("vvvvvv", () => {
    const input = "vvvvvv";

    expect(traverseString(input)).toBe(35);
  });

  it("rvvvbg", () => {
    const input = "rvvvbg";

    expect(traverseString(input)).toBe(33);
  });

  it("groovyyoyo", () => {
    const input = "rvgyyyoooo";

    expect(traverseString(input)).toBe(55);
  });

  it.only("roygbvroygbvroygbv", () => {
    const input = "rrrvvvbbbgggyyyooo";

    expect(traverseString(input)).toBe(103);
  });

  it("actual input", () => {
    const input =
      "bgoogvbbggggbbbooovvbbggobroovrobbbbrgrbbgbgbvbbbgrvgbggvbvvrovorbgvbvbrbobvvobgbbgbgorvbgrgrgvgorbrrbroobgvgbbogvvrvvrbvoovorgovbvbbrvrrbvrvbrrbgbgbvrbggoroobbvovbgvvovvbovbvgoovbvvvovrrobobvovggbvrovvgbvovgrrovggbvggvrogorbogvoorbvvbvbovrrobbrorvgvggvrrgrogvorvorobbvrvrogovrgbobbrbbvgogogorgbbgvrvobvrvovbrvvrvoooovrrvgvgboobrgobbrbovorgbvbgbbbrbgbrorogrobobgbogvvrrovrrgrorvbrobgbvvoorbggbgrbvgbobovgbgrgbrgborroggorbogogvovgbrbrrroobovorobgorooggbgvorggrbbbboooovrbbrvbggbvrbbvovgobbbvvoovorbrgvrogbovvrbvbgbgvgvgbrobbgooogbrggorbrgbrgobbogvbgbgbbvobbgvbgrorgrogbvorborbrvgvobrbvoovbvvbvvrrgbgrvvbrbbobbvgvoororooooborrbbbgvovogogrgorbobrbggvoorgrovvogrrrbrgbvbrboobvobovvrrvbbvrvovbgrgvvbvvggovrobogvggobbvvbogbbvbvrvvbvvvogbbvorgggbgrrgvrrrbvogrbrbgggobvbgvgbbbbgborooobbrbrvobbbrgboorbrvvobvbrvovovrborvobbborbrobrrbgvvobooogbvbvovrvbvvbrvgvbbobovvvorbrrvvgrobvgbboogrbrbovgrovbrgbbggvgooovbrogogrgbbvogvggobogrgrrvvvbvbvbgobggvbbgrvbvrrorbgvvgogrbovogrorrgvrrvobbgvobbbvovrbbvggrobovvbbrvvgrrbgobbbgrrbgrgobbgrvgoborogvbgvgboogbbvovrgvbrorobbvvbvvoorvbbgvvborb";

    expect(traverseString(input)).toBe(3790);
  });

  it("advances to the next index for consecutive characters", () => {
    expect(traverseString("bb")).toBe(10);
  });

  //   it("actual input bottom three", async () => {
  //     console.log(await solveBottomThree("./src/day01.txt"));
  //   });
});
