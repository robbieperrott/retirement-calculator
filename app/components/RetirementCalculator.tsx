"use client"
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { CalculationInputs } from "../types";
import CalculationResult from "./CalculationResult";
import InputForm, { initialFormState, InputFormState } from "./InputForm";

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

  return <div className="grid md:grid-cols-3 grid-cols-1 gap-12">
    <Card className="md:col-span-1">
      <CardContent>
        <InputForm formState={formState} onChange={setFormState}/>
      </CardContent>    
    </Card>
    <Card className="md:col-span-2">
      <CardContent>
        {calculationInputs === null ? <Instructions instructions={instructions}/> : <CalculationResult
          currentAge={calculationInputs.currentAge}
          retirementAge={calculationInputs.retirementAge}
          currentSavings={calculationInputs.currentSavings}
          monthlyContribution={calculationInputs.monthlyContribution}
          expectedAnnualReturnPercent={calculationInputs.expectedAnnualReturnPercent}
        />}
      </CardContent>
    </Card>
  </div>;
}

interface InstructionsProps {
  instructions: string[];
}

function Instructions(props: InstructionsProps) {
  const {instructions} = props;

  return <div className="text-muted text-sm">
    <ul>
      {instructions.map((instruction, index) => <li key={index}>{instruction}</li>)}
    </ul>
  </div>
}