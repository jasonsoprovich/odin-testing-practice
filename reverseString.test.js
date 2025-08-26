import { expect, test } from "vitest";
import { reverseString } from "./reverseString.js";

test("reverse string", () => {
  const result = reverseString("String to reverse.");
  expect(result).toBe(".esrever ot gnirtS");
});
