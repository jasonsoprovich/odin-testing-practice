import { describe, beforeEach, expect, test } from "vitest";
import { Calculator, calculator } from "../src/calculator.js";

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
    expect(calc.multiply(3, 5)).toBe(15);
  });

  test("multiply two numbers - zero", () => {
    expect(calc.multiply(3, 0)).toBe(0);
  });

  test("multiply two numbers - negative", () => {
    expect(calc.multiply(3, -5)).toBe(-15);
  });

  test("divide two numbers", () => {
    expect(calc.divide(6, 2)).toBe(3);
  });

  test("divide two numbers - negative", () => {
    expect(calc.divide(6, -2)).toBe(-3);
  });

  test("divide two numbers - float", () => {
    expect(calc.divide(6, 4)).toBe(1.5);
  });

  test("divide two numbers - div/0", () => {
    expect(calc.divide(6, 0)).toBe("#DIV/0!");
  });
});
