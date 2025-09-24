"use client"

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChangeEvent } from "react";

export type InputFormState = {
    currentAge: string;
    retirementAge: string     
    currentSavings: string;     
    monthlyContribution: string;
    expectedAnnualReturn: string;
}

export const initialFormState: InputFormState = {
    currentAge: '0',
    retirementAge: '30',
    currentSavings: '20000',
    monthlyContribution: '1000',
    expectedAnnualReturn: '8',
}

interface InputsProps {
    formState: InputFormState;
    onChange: (formState: InputFormState) => void;
}

export default function InputForm(props: InputsProps) {
    const {formState, onChange} = props;

    return <div className="flex flex-col gap-8 w-full">
        <LabelledFloatInput
            id="currentAge"
            placeholder="Enter your current age..."
            label="Current age"
            value={formState.currentAge}
            onChange={(value) => onChange({...formState, currentAge: value})}
            unit="Years"
        />
        <LabelledFloatInput
            id="retirementAge"
            placeholder="Enter your expected retirement age..."
            label="Retirement age"
            value={formState.retirementAge}
            onChange={(value) => onChange({...formState, retirementAge: value})}
            unit="Years"
        />
        <LabelledFloatInput
            id="currentSaving"
            placeholder="Enter your current savings..."
            label="Current savings"
            value={formState.currentSavings}
            onChange={(value) => onChange({...formState, currentSavings: value})}
            unit="ZAR"
        />
        <LabelledFloatInput
            id="monthlyContribution"
            placeholder="Enter your monthly contribution..."
            label="Monthly contribution"
            value={formState.monthlyContribution}
            onChange={(value) => onChange({...formState, monthlyContribution: value})}
            unit="ZAR"
        />
        <LabelledFloatInput
            id="currentAge"
            placeholder="Enter your expected annual investment return..."
            label="Expected annual investment return"
            value={formState.expectedAnnualReturn}
            onChange={(value) => onChange({...formState, expectedAnnualReturn: value})}
            unit="%"
        />
    </div>
}

interface LabelledFloatInputProps {
    id: string;
    label: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    unit: string;
}

function LabelledFloatInput(props: LabelledFloatInputProps) {
    const {id, label, placeholder, value, onChange, unit} = props;

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        if (newValue === '' || /^-?\d*\.?\d*$/.test(newValue)) {
            onChange(newValue);
        } 
    }

    return <div className="flex flex-col gap-3">
        <Label htmlFor={id}>{label}<small className="text-muted">({unit})</small></Label>
        <Input type="text" placeholder={placeholder} value={value} onChange={handleChange}/>
    </div>
}