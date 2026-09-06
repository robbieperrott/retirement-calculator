"use client"

import { CalculationInputs } from "../types";
import { calculateTotalSavings } from "../utils";
import GrowthChart from "./GrowthChart";

const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'ZAR',
});

interface CalculationResultProps extends CalculationInputs {
    isValid: boolean;
}

export default function CalculationResult(props: CalculationResultProps) {
    const {currentAge, retirementAge, currentSavings, monthlyContribution, expectedAnnualReturnPercent, isValid} = props;

    const result = calculateTotalSavings(currentSavings, expectedAnnualReturnPercent, currentAge, retirementAge, monthlyContribution)

    return <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
            <div className="font-semibold">Expected Total Savings at Retirement</div>
            <div className="text-2xl font-extrabold">{(result !== null && isValid) ? formatter.format(result) : "-"}</div>
        </div>
        <GrowthChart
            currentAge={currentAge}
            retirementAge={retirementAge}
            currentSavings={currentSavings}
            monthlyContribution={monthlyContribution}
            expectedAnnualReturnPercent={expectedAnnualReturnPercent}
        />
    </div>
}