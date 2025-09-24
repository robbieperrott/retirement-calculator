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
