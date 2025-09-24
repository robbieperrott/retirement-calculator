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
