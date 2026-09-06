export function calculateTotalSavings(
  principal: number | null,
  interestRate: number | null,
  startAge: number | null,
  endAge: number | null,
  monthlyContribution: number | null,
): number | null {
  if (principal === null || interestRate === null || startAge === null || endAge === null || monthlyContribution === null) {
    return null;
  }
  const years = endAge - startAge;
  const yearlyContribution = monthlyContribution * 12;
  return principal * (1 + interestRate) ** years + (yearlyContribution * ((1 + interestRate) ** years - 1)) / interestRate;
}

export function generateIntegerArray(start: number, end: number): number[] {
  const length = end - start + 1;
  return Array.from({ length }, (_, index) => start + index);
}

export const parseIntOrNull = (formField: string): number | null => {
  return formField === "" ? null : parseInt(formField)
}

export const parseFloatOrNull = (formField: string): number | null => {
  return formField === "" ? null : parseFloat(formField)
}

export const parseFloatPercentageOrNull = (formField: string): number | null => {
  const floatOrNull = parseFloatOrNull(formField);
  return floatOrNull ? floatOrNull / 100 : null;
}
