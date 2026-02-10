export const filterPrimes = (arr: number[]): number[] => {
  const isPrime = (n: number): boolean => {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++) {
      if (n % i === 0) return false;
    }
    return true;
  };

  return arr.filter(isPrime);
};
