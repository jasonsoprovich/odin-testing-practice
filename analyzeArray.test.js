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

  test.todo("analyze array - max only", () => {
    expect(array.average([2, 1, 6, 3])).toBe(6);
  });

  test.todo("analyze array - length only", () => {
    expect(array.average([2, 1, 6, 3])).toBe(4);
  });
});
