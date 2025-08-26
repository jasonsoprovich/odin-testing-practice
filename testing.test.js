import { expect, test } from "vitest";
import { capitalize, reverseString } from "./testing.js";

test("capitalize first character", () => {
  const result = capitalize("test");
  expect(result[0]).toBe(result[0].toUpperCase());
  expect(result).toBe("Test");
});

test("reverse string", () => {
  const result = reverseString("String to reverse.");
  expect(result).toBe(".esrever ot gnirtS");
});
