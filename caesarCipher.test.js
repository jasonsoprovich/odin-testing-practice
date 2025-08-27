import { describe, expect, test } from "vitest";
import { caesarCipher } from "./caesarCipher.js";

test("test wrapping", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});

test.todo("test case preservation", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test.todo("test punctuation", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
