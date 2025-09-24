"use client"
import { useEffect, useState } from "react";
import InputForm, { initialFormState, InputFormState } from "./InputForm";
import CalculationResult from "./CalculationResult";
import { CalculationInputs } from "../types";

export default function RetirementCalculator() {
  const [formState, setFormState] = useState<InputFormState>(
    initialFormState
  )
  const [calculationInputs, setCalculationInputs] = useState<CalculationInputs | null>(null);
  const [instructions, setInstructions] = useState<string[]>([])
 
  useEffect(() => {
    const parseIntOrNull = (formField: string): number | null => {
      return formField === "" ? null : parseInt(formField)
    }

    const parseFloatOrNull = (formField: string): number | null => {
      return formField === "" ? null : parseFloat(formField)
    }

    const parseFloatPercentageOrNull = (formField: string): number | null => {
      const floatOrNull = parseFloatOrNull(formField);
      return floatOrNull ? floatOrNull / 100 : null;
    }
    const currentAge = parseIntOrNull(formState.currentAge);
    const retirementAge = parseIntOrNull(formState.retirementAge);
    const currentSavings = parseFloatOrNull(formState.currentSavings);
    const monthlyContribution = parseFloatOrNull(formState.monthlyContribution);
    const expectedAnnualReturnPercent = parseFloatPercentageOrNull(formState.expectedAnnualReturn);

    const newInstructions = [];

    if (currentAge === null || retirementAge === null || currentSavings === null || monthlyContribution === null || expectedAnnualReturnPercent === null) {
      setCalculationInputs(null);
      setInstructions(["Please fill out all the input fields to view your expected retirement savings."]);
      return;
    }
    const currentAgeLessThanOrEqualToRetirementAge = currentAge > retirementAge;
    if (currentAgeLessThanOrEqualToRetirementAge) {
      newInstructions.push("Please ensure that your retirement age is greater than the current age.");
    }
    const hasNegativeNumbers = currentAge < 0 || retirementAge < 0 || currentSavings < 0 || monthlyContribution < 0 || expectedAnnualReturnPercent < 0;
    if (hasNegativeNumbers) {
      newInstructions.push("Please provide only non-negative numbers")
    }

    if (currentAgeLessThanOrEqualToRetirementAge || hasNegativeNumbers) {
      setCalculationInputs(null);
      setInstructions(newInstructions);
      return;
    }

    setInstructions([]);
    setCalculationInputs({
        currentAge,
        retirementAge,
        currentSavings,
        monthlyContribution,
        expectedAnnualReturnPercent,
    });
  }, [formState])

  return <div className="flex gap-12">
    <div className="w-1/3">
        <InputForm formState={formState} onChange={setFormState}/>
    </div>
    <div className="w-2/3">
        {calculationInputs === null ? <Instructions instructions={instructions}/> : <CalculationResult
          currentAge={calculationInputs.currentAge}
          retirementAge={calculationInputs.retirementAge}
          currentSavings={calculationInputs.currentSavings}
          monthlyContribution={calculationInputs.monthlyContribution}
          expectedAnnualReturnPercent={calculationInputs.expectedAnnualReturnPercent}
        />}
    </div>
  </div>;
}

interface InstructionsProps {
  instructions: string[];
}

function Instructions(props: InstructionsProps) {
  const {instructions} = props;

  return <div className="text-muted">
    <ul>
      {instructions.map((instruction, index) => <li key={index}>{instruction}</li>)}
    </ul>
  </div>
}