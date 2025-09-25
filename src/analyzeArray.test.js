import { analyzeArray } from "./index.js";

describe("analyzeArray function that takes an array of numbers and returns an object with average, min, max, and length", () => {
  it("analyzeArray returns an object", () => {
    expect(typeof analyzeArray([1, 8, 3, 4, 2, 6])).toBe("object");
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).not.toBeNull();
  });

  it("analyzeArray returns an object with the property 'average' that holds the average number of all numbers in passed array", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6]).average).toBe(4);
  });

  it("analyzeArray returns an object with the property 'min' that holds the smallest number of all numbers in passed array", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6]).min).toBe(1);
  });

  it("analyzeArray returns an object with the property 'max' that holds the largest number of all numbers in passed array", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6]).max).toBe(8);
  });

  it("analyzeArray returns an object with the property 'length' that holds the length of the passed array", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6]).length).toBe(6);
  });

  it("analyzeArray works as intended with passed negative numbers", () => {
    expect(analyzeArray([1, -1, 3, 4, 2, 6]).min).toBe(-1);
  });
  /*
  it("analyzeArray", () => {
    expect().toBe();
  });

  */
});

// Output is a string/works with strings

// Same length

// does not work with decimals
