import { describe, beforeEach, expect, test } from "vitest";
import { Calculator, calculator } from "./calculator.js";

describe("calculator methods", () => {
  let calc;

  beforeEach(() => {
    calc = new Calculator();
  });

  test("add two numbers", () => {
    expect(calc.add(5, 3)).toBe(8);
  });
});
