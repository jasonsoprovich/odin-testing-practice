import { describe, beforeEach, expect, test } from "vitest";
import { AnalyzeArray } from "../src/analyzeArray.js";

describe("analyze array tests", () => {
  let array;

  beforeEach(() => {
    array = new AnalyzeArray();
  });

  test("analyze array - average only", () => {
    expect(array.average([1, 8, 3, 4, 2, 6])).toBe(4);
  });

  test("analyze array - min only", () => {
    expect(array.min([1, 8, 3, 4, 2, 6])).toBe(1);
  });

  test("analyze array - max only", () => {
    expect(array.max([1, 8, 3, 4, 2, 6])).toBe(8);
  });

  test("analyze array - length only", () => {
    expect(array.length([1, 8, 3, 4, 2, 6])).toBe(6);
  });

  test("analyze array - bundled object", () => {
    expect(array.object([1, 8, 3, 4, 2, 6])).toStrictEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });
});
