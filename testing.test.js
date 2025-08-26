import { expect, test } from "vitest";
import { capitalize } from "./testing.js";

test("capitalize first character", () => {
  const result = capitalize("test");
  expect(result[0]).toBe(result[0].toUpperCase());
  expect(result).toBe("Test");
});
