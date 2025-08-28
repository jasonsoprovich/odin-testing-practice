import { expect, test } from "vitest";
import { reverseString } from "../src/reverseString.js";

test("reverse string - multi word", () => {
  const result = reverseString("String to reverse.");
  expect(result).toBe(".esrever ot gnirtS");
});

test("reverse string - single word", () => {
  const result = reverseString("String");
  expect(result).toBe("gnirtS");
});

test("reverse string - empty", () => {
  const result = reverseString("");
  expect(result).toBe("");
});

test("reverse string - single char", () => {
  const result = reverseString("S");
  expect(result).toBe("S");
});
