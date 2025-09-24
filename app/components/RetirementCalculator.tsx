"use client"
import { useState } from "react";
import InputForm, { initialFormState, InputFormState } from "./InputForm";
import CalculationResult from "./CalculationResult";

export type CalculationInputs = {
    currentAge: number | null;
    retirementAge: number | null;     
    currentSavings: number | null;     
    monthlyContribution: number | null;
    expectedAnnualReturnPercent: number | null;
}

export default function RetirementCalculator() {
  const [formState, setFormState] = useState<InputFormState>(
    initialFormState
  )

  const parseFloatOrNull = (formField: string): number | null => {
    return formField === "" ? null : parseFloat(formField)
  }

  const parseFloatPercentageOrNull = (formField: string): number | null => {
    const floatOrNull = parseFloatOrNull(formField);
    return floatOrNull ? floatOrNull / 100 : null;
  }

  const calculationInputs = (): CalculationInputs => {
    return {
        currentAge: parseFloatOrNull(formState.currentAge),
        retirementAge: parseFloatOrNull(formState.retirementAge),
        currentSavings: parseFloatOrNull(formState.currentSavings),
        monthlyContribution: parseFloatOrNull(formState.monthlyContribution),
        expectedAnnualReturnPercent: parseFloatPercentageOrNull(formState.expectedAnnualReturn),
    }
  }

  return <div className="flex gap-12">
    <div className="w-1/3">
        <InputForm formState={formState} onChange={setFormState}/>
    </div>
    <div className="w-2/3">
         <CalculationResult calculationInputs={calculationInputs()}/>
    </div>
  </div>;
}
