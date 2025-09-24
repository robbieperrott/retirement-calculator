"use client"

import { useEffect, useState } from "react";
import { CalculationInputs } from "./RetirementCalculator"
import { calculateTotalSavings } from "../utils";
import GrowthChart from "./GrowthChart";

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

    const hasNullInputs = currentAge === null
            || retirementAge === null
            || currentSavings === null
            || monthlyContribution === null
            || expectedAnnualReturnPercent === null

    useEffect(() => {
        console.log("*")
        if (hasNullInputs) {
            setResult(null);
        } else {
            setResult(calculateTotalSavings(currentSavings, expectedAnnualReturnPercent, retirementAge - currentAge, 12*monthlyContribution))
        }
    }, [currentAge, retirementAge, currentSavings, monthlyContribution, expectedAnnualReturnPercent, hasNullInputs]);

    return <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
            <div className="font-semibold">Expected Total Savings at Retirement</div>
            <div>
                {result ? <div className="text-2xl font-extrabold">{formatter.format(result)}</div> : <small className="text-muted">Enter all the inputs to view your expected retirement savings</small>}
            </div>
        </div>
        {!hasNullInputs && <GrowthChart
            currentAge={currentAge}
            retirementAge={retirementAge}
            currentSavings={currentSavings}
            monthlyContribution={monthlyContribution}
            expectedAnnualReturnPercent={expectedAnnualReturnPercent}
        />}
    </div>
}