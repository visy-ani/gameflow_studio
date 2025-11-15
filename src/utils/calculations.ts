// Calculation utility functions for testing CodeRabbit's unit test generation
// These functions are intentionally simple to test automated test generation

export const add = (a: number, b: number): number => {
  return a + b;
};

export const subtract = (a: number, b: number): number => {
  return a - b;
};

export const multiply = (a: number, b: number): number => {
  return a * b;
};

export const divide = (a: number, b: number): number => {
  if (b === 0) {
    throw new Error("Division by zero is not allowed");
  }
  return a / b;
};

export const power = (base: number, exponent: number): number => {
  return Math.pow(base, exponent);
};

export const factorial = (n: number): number => {
  if (n < 0) {
    throw new Error("Factorial is not defined for negative numbers");
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
};

export const isEven = (n: number): boolean => {
  return n % 2 === 0;
};

export const isOdd = (n: number): boolean => {
  return n % 2 !== 0;
};

export const max = (numbers: number[]): number => {
  if (numbers.length === 0) {
    throw new Error("Cannot find max of empty array");
  }
  return Math.max(...numbers);
};

export const min = (numbers: number[]): number => {
  if (numbers.length === 0) {
    throw new Error("Cannot find min of empty array");
  }
  return Math.min(...numbers);
};

export const average = (numbers: number[]): number => {
  if (numbers.length === 0) {
    throw new Error("Cannot calculate average of empty array");
  }
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  return sum / numbers.length;
};

export const percentage = (part: number, total: number): number => {
  if (total === 0) {
    throw new Error("Cannot calculate percentage with zero total");
  }
  return (part / total) * 100;
};

export const roundToDecimalPlaces = (num: number, places: number): number => {
  const factor = Math.pow(10, places);
  return Math.round(num * factor) / factor;
};

export const clamp = (value: number, min: number, max: number): number => {
  if (min > max) {
    throw new Error("Min value cannot be greater than max value");
  }
  return Math.min(Math.max(value, min), max);
};

