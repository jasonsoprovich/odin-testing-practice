import { describe, beforeEach, expect, test } from "vitest";
import { CaesarCipher } from "./caesarCipher.js";

describe("caesar cipher tests", () => {
  let cipher;

  beforeEach(() => {
    cipher = new CaesarCipher();
  });

  test("test wrapping", () => {
    expect(cipher.encrypt("xyz")).toBe("abc");
  });

  test.todo("test case preservation", () => {
    expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  });

  test.todo("test punctuation", () => {
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });
});
