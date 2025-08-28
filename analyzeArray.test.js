import { describe, beforeEach, expect, test } from "vitest";
import { AnalyzeArray } from "./analyzeArray.js";

describe("analyze array tests", () => {
  let array;

  beforeEach(() => {
    array = new AnalyzeArray();
  });

  test("analyze array - average only", () => {
    expect(array.average([1, 2, 6])).toBe(3);
  });
});
