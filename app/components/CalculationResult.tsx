"use client"

import { useEffect, useState } from "react";
import { CalculationInputs } from "./RetirementCalculator"

interface CalculationResultProps {
    calculationInputs: CalculationInputs;
}

const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'ZAR',
});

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
        {result ? formatter.format(result) : <small className="text-muted">Enter all the inputs to view your expected retirement savings</small>}
    </div>
}