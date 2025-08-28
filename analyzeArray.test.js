import { describe, beforeEach, expect, test } from "vitest";
import { AnalyzeArray } from "./analyzeArray.js";

describe("analyze array tests", () => {
  let array;

  beforeEach(() => {
    array = new AnalyzeArray();
  });

  test("analyze array - average only", () => {
    expect(array.average([2, 1, 6, 3])).toBe(3);
  });

  test("analyze array - min only", () => {
    expect(array.min([2, 1, 6, 3])).toBe(1);
  });

  test("analyze array - max only", () => {
    expect(array.max([2, 1, 6, 3])).toBe(6);
  });

  test("analyze array - length only", () => {
    expect(array.length([2, 1, 6, 3])).toBe(4);
  });

  test("analyze array - bundled object", () => {
    expect(array.length([1, 8, 3, 4, 2, 6])).toBe({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });
});
