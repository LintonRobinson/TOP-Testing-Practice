import { capitalize } from "./index.js";

describe("capitalize function", () => {
  it("Capitalize function should be defined", () => {
    expect(capitalize).toBeDefined();
  });

  it("Return input string with first character capitalized", () => {
    expect(capitalize("test")).toBe("Test");
  });

  it("Capitalize returns a string", () => {
    expect(typeof capitalize("test")).toBe("string");
  });

  // Additional edge cases
});
