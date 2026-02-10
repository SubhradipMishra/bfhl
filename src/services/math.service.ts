const gcd = (a: number, b: number): number =>
  b === 0 ? a : gcd(b, a % b);

const lcm = (a: number, b: number): number =>
  (a * b) / gcd(a, b);

export const hcfArray = (arr: number[]): number =>
  arr.reduce(gcd);

export const lcmArray = (arr: number[]): number =>
  arr.reduce(lcm);
