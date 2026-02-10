export const generateFibonacci = (n: number): number[] => {
  if (!Number.isInteger(n) || n < 0) throw new Error("Invalid input");

  const result: number[] = [];
  let a = 0, b = 1;

  for (let i = 0; i < n; i++) {
    result.push(a);
    [a, b] = [b, a + b];
  }

  return result;
};
