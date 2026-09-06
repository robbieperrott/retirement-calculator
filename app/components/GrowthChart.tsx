"use client"

import { CartesianGrid, Line, LineChart, TooltipProps, XAxis } from "recharts"

import {
    ChartConfig,
    ChartContainer,
    ChartTooltip,
} from "@/components/ui/chart"
import { cn } from "@/lib/utils"
import { CalculationInputs } from "../types"
import { calculateTotalSavings, generateIntegerArray } from "../utils"

const PLACEHOLDER_START_AGE = 10;
const PLACEHOLDER_END_AGE = 60;

const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'ZAR',
});

export default function GrowthChart(props: CalculationInputs) {
    const { currentAge, retirementAge, currentSavings, monthlyContribution, expectedAnnualReturnPercent } = props;

    const isComplete = currentAge !== null && retirementAge !== null && currentSavings !== null && monthlyContribution !== null && expectedAnnualReturnPercent !== null;

    const chartData = isComplete
        ? generateIntegerArray(currentAge, retirementAge).map(age => {
            const savings = calculateTotalSavings(currentSavings, expectedAnnualReturnPercent, currentAge, age, monthlyContribution);
            return {age, savings}
        })
        : generateIntegerArray(PLACEHOLDER_START_AGE, PLACEHOLDER_END_AGE).map(age => ({
            age,
            savings: null,
        }));

    const chartConfig = {
        savings: {
            label: "savings",
            color: "var(--chart-2)",
        },
    } satisfies ChartConfig

    return (
        <>
            <div className="flex flex-col gap-2">
                <div className="font-semibold">Expected Savings Over Time</div>
                <div className="text-sm">Hover over the chart to view your expected savings at each year from now until you retire.</div>
            </div>
            <div className="relative">
                <ChartContainer
                    config={chartConfig}
                    className={cn(!isComplete && "opacity-40 grayscale pointer-events-none")}
                >
                <LineChart
                    accessibilityLayer
                    data={chartData}
                    margin={{
                    left: 12,
                    right: 12,
                    }}
                >
                    <CartesianGrid vertical={false} />
                    <XAxis
                    dataKey="age"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    />
                    {isComplete && (
                        <ChartTooltip
                        cursor={false}
                        content={<GrowthChartTooltipContent />}
                        />
                    )}
                    <Line
                    dataKey="savings"
                    type="natural"
                    stroke="var(--color-savings)"
                    strokeWidth={2}
                    dot={false}
                    isAnimationActive={isComplete}
                    />
                </LineChart>
                </ChartContainer>
                {!isComplete && (
                    <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-muted-foreground">
                        Fill out the form to see your expected savings over time.
                    </div>
                )}
            </div>
        </>
  )
}

function GrowthChartTooltipContent({ active, payload, label }: TooltipProps<number, string>) {
    const savings = payload?.[0]?.value;
    if (!active || typeof savings !== "number") {
        return null;
    }
    return (
        <div className="rounded-lg border bg-background px-3 py-2 text-sm shadow-sm">
            <div className="text-muted-foreground">Age {label}</div>
            <div className="font-medium">{formatter.format(savings)}</div>
        </div>
    );
}
