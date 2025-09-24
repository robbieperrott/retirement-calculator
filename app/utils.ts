export function calculateTotalSavings(
  p: number,
  r: number,
  t: number,
  c: number
): number {
  /*
    p = principal
    r = interest rate
    t = number of years
    c = yearly contribution
    */
  return p * (1 + r) ** t + (c * ((1 + r) ** t - 1)) / r;
}

export function generateIntegerArray(start: number, end: number): number[] {
  const length = end - start + 1;
  return Array.from({ length }, (_, index) => start + index);
}
