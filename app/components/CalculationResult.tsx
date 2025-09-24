"use client"

import { useEffect, useState } from "react";
import { CalculationInputs } from "./RetirementCalculator"

interface CalculationResultProps {
    calculationInputs: CalculationInputs;
}

export default function CalculationResult(props: CalculationResultProps) {
    const {currentAge, retirementAge, currentSavings, monthlyContribution, expectedAnnualReturnPercent} = props.calculationInputs;

    const [result, setResult] = useState<number | null>(null);

    useEffect(() => {
        if (
            currentAge === null
            || retirementAge === null
            || currentSavings === null
            || monthlyContribution === null
            || expectedAnnualReturnPercent === null
        ) {
            setResult(null);
        } else {
            const yearlyContribution = 12*monthlyContribution;
            const yearsUntilRetirement = retirementAge - currentAge;
            const totalSavings = currentSavings*(1+expectedAnnualReturnPercent) + ((yearlyContribution)*((1+expectedAnnualReturnPercent)**(yearsUntilRetirement) - 1))/expectedAnnualReturnPercent;
            setResult(totalSavings)
        }
    }, [currentAge, retirementAge, currentSavings, monthlyContribution, expectedAnnualReturnPercent]);

    return <div>
        <div className="text-lg font-bold">Result:</div>
        <p>{result?.toFixed(2)}</p>
    </div>
}