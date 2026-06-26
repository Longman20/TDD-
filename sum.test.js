import calculate from "./testAsignment";
import { capitalize } from "./testAsignment";
import { reverseString } from "./testAsignment";
import { cipher } from "./testAsignment";
import { analyzeArray } from "./testAsignment";

test("adds 1 + 2 to equal 3", () => {
  expect(calculate(1, 2, "+")).toBe(3);
});

test("capitalize function exists", () => {
  expect(capitalize).toBeDefined();
});
test("capitalize function capitalizes the first letter of a string", () => {
  expect(capitalize("hello")).toBe("Hello");
});
test("capitalize function handles single-letter strings", () => {
  expect(capitalize("a")).toBe("A");
});
test("capitalize function handles first letters in each word of a string", () => {
  expect(capitalize("hello world")).toBe("Hello World");
});
test("reverseString function exists", () => {
  expect(reverseString).toBeDefined();
});
test("reverseString function reverses a string", () => {
  expect(reverseString("hello")).toBe("olleh");
});
test("reverse words in a string", () => {
  expect(reverseString("hello world")).toBe("dlrow olleh");
});
test("calculates the sum of two numbers", () => {
  expect(calculate(5, 10, "+")).toBe(15);
});
test("calculates the difference of two numbers", () => {
  expect(calculate(5, 1, "-")).toBe(4);
});
test("calculates the product of two numbers", () => {
  expect(calculate(5, 2, "*")).toBe(10);
});
test("calculates the quotient of two numbers", () => {
  expect(calculate(10, 2, "/")).toBe(5);
});
test("throws an error when dividing by zero", () => {
  expect(() => calculate(10, 0, "/")).toThrow("Denominator cannot be zero");
});
test("cipher function works correctly", () => {
  expect(cipher("xyz", 3)).toBe("abc");
});
test("cipher function preserves case)", () => {
  expect(cipher("HeLLo", 3)).toBe("KhOOr");
});
test("cipher function handles non-alphabetic characters", () => {
  expect(cipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
test("analyzeArray function returns average", () => {
  expect(analyzeArray([1, 2, 3, 4, 5]).average).toBe(3);
});
test("analyzeArray function returns min", () => {
  expect(analyzeArray([1, 2, 3, 4, 5]).min).toBe(1);
});
test("analyzeArray function returns max", () => {
  expect(analyzeArray([1, 2, 3, 4, 5]).max).toBe(5);
});
test("analyzeArray function returns length", () => {
  expect(analyzeArray([1, 2, 3, 4, 5]).length).toBe(5);
});
