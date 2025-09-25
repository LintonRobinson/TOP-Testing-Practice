import { calculator } from "./index.js";

describe("addidtion method", () => {
  it("addition method should be defined", () => {
    expect(calculator.addition).toBeDefined();
  });

  it("addition method should return the sum of two numbers", () => {
    expect(calculator.addition(2, 1)).toBe(3);
  });

  it("addition method should return a number", () => {
    expect(calculator.addition(2, 1)).toBe(3);
  });

  // Additional edge cases
});

describe("subtraction method", () => {
  it("subtraction method should be defined", () => {
    expect(calculator.subtraction).toBeDefined();
  });

  it("subtraction method should return difference between two numbers", () => {
    expect(calculator.subtraction(2, 1)).toBe(1);
  });

  // Additional edge cases
});

describe("multiplication method", () => {
  it("multiplication method should be defined", () => {
    expect(calculator.multiplication).toBeDefined();
  });

  it("multiplication method should return the product of two numbers", () => {
    expect(calculator.multiplication(2, 1)).toBe(2);
  });
  // Additional edge cases
});

describe("division method", () => {
  it("division method should be defined", () => {
    expect(calculator.division).toBeDefined();
  });

  it("division method should return the quotient of two numbers", () => {
    expect(calculator.division(2, 1)).toBe(2);
  });
  // Additional edge cases
});
