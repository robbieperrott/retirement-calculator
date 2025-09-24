"use client"

import { CartesianGrid, Line, LineChart, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { calculateTotalSavings, generateIntegerArray } from "../utils"

export const description = "A line chart"

interface GrowthChartProps {
    currentAge: number;
    retirementAge: number;     
    currentSavings: number;     
    monthlyContribution: number;
    expectedAnnualReturnPercent: number;
}

export default function GrowthChart(props: GrowthChartProps) {
    const {currentAge, retirementAge, currentSavings, monthlyContribution, expectedAnnualReturnPercent} = props;

    const chartData = generateIntegerArray(currentAge, retirementAge).map(age => {
        const savings = calculateTotalSavings(currentSavings, expectedAnnualReturnPercent, age - currentAge, 12*monthlyContribution);
        return {age, savings}
    })

    const chartConfig = {
        savings: {
            label: "savings",
            color: "var(--chart-2)",
        },
    } satisfies ChartConfig

    return (
        <Card>
        <CardHeader>
            <CardTitle>Expected Savings Over Time</CardTitle>
            <CardDescription>Hover over the chart to view your expected savings at each year from now until you retire.</CardDescription>
        </CardHeader>
        <CardContent>
            <ChartContainer config={chartConfig}>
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
                <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
                />
                <Line
                dataKey="savings"
                type="natural"
                stroke="var(--color-savings)"
                strokeWidth={2}
                dot={false}
                />
            </LineChart>
            </ChartContainer>
        </CardContent>
        </Card>
  )
}
