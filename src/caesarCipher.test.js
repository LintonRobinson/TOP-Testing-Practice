import { caesarCipher } from "./index.js";

describe("caesarCipher function", () => {
  it("caesarCipher returns a string", () => {
    expect(typeof caesarCipher("abc")).toBe("string");
  });

  it("caesarCipher returns caesarCipher encrypted input", () => {
    expect(caesarCipher("abc", 1)).toBe("bcd");
  });

  it("caesarCipher returns caesarCipher encrypted input", () => {
    expect(caesarCipher("abc", 1)).toBe("bcd");
  });

  it("caesarCipher returns string that is the same length as string input", () => {
    expect(caesarCipher("abc", 1).split("").length).toBe(3);
  });

  it("caesarCipher wraps shift number greater than 26 to maintain range of alphabet ", () => {
    expect(caesarCipher("abc", 100)).toBe("wxy");
  });

  it("caesarCipher returns shifted value should follow the original lettercase", () => {
    expect(caesarCipher("AbC", 1)).toBe("BcD");
  });

  it("caesarCipher preserves punctuation/other characters in returned value", () => {
    expect(caesarCipher("A!bC", 1)).toBe("B!cD");
  });

  /*
  it("caesarCipher", () => {
    expect().toBe();
  });

  */
});

// Output is a string/works with strings

// Same length

// does not work with decimals
