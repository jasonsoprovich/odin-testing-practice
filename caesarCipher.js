export class CaesarCipher {
  constructor(shift = 3) {
    this.shift = this._normalizeShift(shift);
  }

  _normalizeShift(shift) {
    return ((shift % 26) + 26) % 26;
  }

  _shiftChar(char, shift) {
    const code = char.charCodeAt(0);

    if (code >= 65 && code <= 90) {
      return String.fromCharCode(((code - 65 + shift + 26) % 26) + 65);
    } else if (code >= 97 && code <= 122) {
      return String.fromCharCode(((code - 97 + shift + 26) % 26) + 97);
    } else {
      return char;
    }
  }

  encrypt(str, shift) {
    if (typeof str !== "string") return "Error - Non-string entered.";
    const updatedShift =
      typeof shift === "number" ? this._normalizeShift(shift) : this.shift;

    return str
      .split("")
      .map((char) => this._shiftChar(char, updatedShift))
      .join("");
  }

  decrypt(str, shift) {
    if (typeof str !== "string") return "Error - Non-string entered.";
    const updatedShift =
      typeof shift === "number" ? this._normalizeShift(shift) : this.shift;

    return str
      .split("")
      .map((char) => this._shiftChar(char, -updatedShift))
      .join("");
  }
}
