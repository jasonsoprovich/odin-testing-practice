import { describe, beforeEach, expect, test } from "vitest";
import { CaesarCipher } from "../src/caesarCipher.js";

describe("caesar cipher tests", () => {
  let cipher;

  beforeEach(() => {
    cipher = new CaesarCipher();
  });

  test("encrypt - test wrapping", () => {
    expect(cipher.encrypt("xyz")).toBe("abc");
  });

  test("encrypt - test case preservation", () => {
    expect(cipher.encrypt("HeLLo")).toBe("KhOOr");
  });

  test("encrypt - test punctuation", () => {
    expect(cipher.encrypt("Hello, World!")).toBe("Khoor, Zruog!");
  });

  test("encrypt - shift 4", () => {
    expect(cipher.encrypt("Hello, World!", 4)).toBe("Lipps, Asvph!");
  });

  test("encrypt - non string entry", () => {
    expect(cipher.encrypt(55)).toBe("Error - Non-string entered.");
  });

  test("decrypt - test punctuation", () => {
    expect(cipher.decrypt("Khoor, Zruog!")).toBe("Hello, World!");
  });

  test("decrypt - shift 4", () => {
    expect(cipher.decrypt("Lipps, Asvph!", 4)).toBe("Hello, World!");
  });
});
