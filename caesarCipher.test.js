import { describe, beforeEach, expect, test } from "vitest";
import { CaesarCipher } from "./caesarCipher.js";

describe("caesar cipher tests", () => {
  let cipher;

  beforeEach(() => {
    cipher = new CaesarCipher();
  });

  test("encrypt - test wrapping", () => {
    expect(cipher.encrypt("xyz")).toBe("abc");
  });

  test("encrypt - test case preservation", () => {
    expect(cipher.encrypt("HeLLo", 3)).toBe("KhOOr");
  });

  test("encrypt - test punctuation", () => {
    expect(cipher.encrypt("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });

  test("decrypt - test punctuation", () => {
    expect(decrypt.encrypt("Hello, World!", 3)).toBe("Khoor, Zruog!");
  });
});
