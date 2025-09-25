import { reverseString } from "./index.js";

describe("reverseString function", () => {
  it("reverseString function should be defined", () => {
    expect(reverseString).toBeDefined();
  });

  it("reverseString returns the reversed input string", () => {
    expect(reverseString("test")).toBe("tset");
  });

  it("reverseString returns a string", () => {
    expect(typeof reverseString("test")).toBe("string");
  });

  it("reverseString works with a string with one character", () => {
    expect(reverseString("t")).toBe("t");
  });
  // Additional edge cases
});
