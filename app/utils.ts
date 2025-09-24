function hasNoNullFields<T extends object>(obj: T): boolean {
  // Returns true if all of an objects properties are not null or undefined.
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      const value = obj[key as keyof T];
      if (value === null || typeof value === "undefined") {
        return false;
      }
    }
  }
  return true;
}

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
