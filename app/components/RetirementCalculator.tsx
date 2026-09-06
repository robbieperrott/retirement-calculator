"use client"
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { CalculationInputs } from "../types";
import { parseFloatOrNull, parseFloatPercentageOrNull, parseIntOrNull } from "../utils";
import CalculationResult from "./CalculationResult";
import InputForm, { initialFormState, InputFormState } from "./InputForm";

const emptyCalculationInputs: CalculationInputs = {
  currentAge: null,
  retirementAge: null,
  currentSavings: null,
  monthlyContribution: null,
  expectedAnnualReturnPercent: null,
};

export default function RetirementCalculator() {
  const [formState, setFormState] = useState<InputFormState>(initialFormState);
  const [calculationInputs, setCalculationInputs] = useState<CalculationInputs>(emptyCalculationInputs);

  useEffect(() => {
    setCalculationInputs({
      currentAge: parseIntOrNull(formState.currentAge),
      retirementAge: parseIntOrNull(formState.retirementAge),
      currentSavings: parseFloatOrNull(formState.currentSavings),
      monthlyContribution: parseFloatOrNull(formState.monthlyContribution),
      expectedAnnualReturnPercent: parseFloatPercentageOrNull(formState.expectedAnnualReturn),
    });
  }, [formState]);

  return <div className="grid md:grid-cols-3 grid-cols-1 gap-12">
    <Card className="md:col-span-1 h-fit">
      <CardContent>
        <InputForm formState={formState} onChange={setFormState}/>
      </CardContent>    
    </Card>
    <Card className="md:col-span-2">
      <CardContent>
        <CalculationResult
          currentAge={calculationInputs.currentAge}
          retirementAge={calculationInputs.retirementAge}
          currentSavings={calculationInputs.currentSavings}
          monthlyContribution={calculationInputs.monthlyContribution}
          expectedAnnualReturnPercent={calculationInputs.expectedAnnualReturnPercent}
        />
      </CardContent>
    </Card>
  </div>;
}
