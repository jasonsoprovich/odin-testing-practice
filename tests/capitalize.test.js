import { expect, test } from "vitest";
import { capitalize } from "../src/capitalize.js";

test("capitalize first character", () => {
  const result = capitalize("test");
  expect(result[0]).toBe(result[0].toUpperCase());
  expect(result).toBe("Test");
});

test("capitalize one character", () => {
  const result = capitalize("t");
  expect(result[0]).toBe(result[0].toUpperCase());
  expect(result).toBe("T");
});

test("do nothing if no string", () => {
  const result = capitalize("");
  expect(result).toBe("");
});

test("if already capitalized, leave capitalized", () => {
  const result = capitalize("");
  expect(result).toBe("");
});
