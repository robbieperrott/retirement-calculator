"use client"

import { useEffect, useState } from "react";
import { CalculationInputs } from "./RetirementCalculator"
import { calculateTotalSavings } from "../utils";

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
            setResult(calculateTotalSavings(currentSavings, expectedAnnualReturnPercent, retirementAge - currentAge, 12*monthlyContribution))
        }
    }, [currentAge, retirementAge, currentSavings, monthlyContribution, expectedAnnualReturnPercent]);

    return <div className="flex flex-col gap-8">
        <div>
            <div className="text-lg font-bold">Result:</div>
            <div>{result ? formatter.format(result) : <small className="text-muted">Enter all the inputs to view your expected retirement savings</small>}</div>
        </div>
    </div>
}