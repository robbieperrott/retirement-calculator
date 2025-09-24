"use client"

import { CalculationInputs } from "../types";
import { calculateTotalSavings } from "../utils";
import GrowthChart from "./GrowthChart";

const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'ZAR',
});

export default function CalculationResult(props: CalculationInputs) {
    const {currentAge, retirementAge, currentSavings, monthlyContribution, expectedAnnualReturnPercent} = props;

    const result = calculateTotalSavings(currentSavings, expectedAnnualReturnPercent, retirementAge - currentAge, 12*monthlyContribution)

    return <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
            <div className="font-semibold">Expected Total Savings at Retirement</div>
            <div>
                {result ? <div className="text-2xl font-extrabold">{formatter.format(result)}</div> : <small className="text-muted">Enter all the inputs to view your expected retirement savings</small>}
            </div>
        </div>
        {<GrowthChart
            currentAge={currentAge}
            retirementAge={retirementAge}
            currentSavings={currentSavings}
            monthlyContribution={monthlyContribution}
            expectedAnnualReturnPercent={expectedAnnualReturnPercent}
        />}
    </div>
}