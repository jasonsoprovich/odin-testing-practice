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

  test("subtract two numbers", () => {
    expect(calc.subtract(5, 3)).toBe(2);
  });

  test("subtract two numbers - negatives", () => {
    expect(calc.subtract(3, 5)).toBe(-2);
  });

  test("multiply two numbers", () => {
    expect(calc.subtract(3, 5)).toBe(15);
  });

  test("multiply two numbers - zero", () => {
    expect(calc.subtract(3, 0)).toBe(0);
  });

  test("multiply two numbers - negative", () => {
    expect(calc.subtract(3, -5)).toBe(-15);
  });
});
