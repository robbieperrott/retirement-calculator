"use client"

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChangeEvent, useEffect, useState } from "react";
import { parseIntOrNull } from "../utils";

const FORM_STATE_DEBOUNCE_MS = 500;

function useDebouncedValue<T>(value: T, delayMs: number): T {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timeoutId = setTimeout(() => setDebouncedValue(value), delayMs);
        return () => clearTimeout(timeoutId);
    }, [value, delayMs]);

    return debouncedValue;
}

const FIELD_NAMES: Record<keyof InputFormState, string> = {
    currentAge: "current age",
    retirementAge: "retirement age",
    currentSavings: "current savings",
    monthlyContribution: "monthly contribution",
    expectedAnnualReturn: "expected annual investment return",
}

function getRequiredError(field: keyof InputFormState, value: string): string | undefined {
    return value === "" ? `Please enter your ${FIELD_NAMES[field]} above.` : undefined;
}

export type InputFormState = {
    currentAge: string;
    retirementAge: string     
    currentSavings: string;     
    monthlyContribution: string;
    expectedAnnualReturn: string;
}

export const initialFormState: InputFormState = {
    currentAge: '',
    retirementAge: '',
    currentSavings: '',
    monthlyContribution: '',
    expectedAnnualReturn: '',
}

interface InputsProps {
    formState: InputFormState;
    onChange: (formState: InputFormState) => void;
}

export default function InputForm(props: InputsProps) {
    const {onChange} = props;
    const [localFormState, setLocalFormState] = useState<InputFormState>(props.formState);
    const [touched, setTouched] = useState<Partial<Record<keyof InputFormState, boolean>>>({});

    const handleBlur = (field: keyof InputFormState) => {
        setTouched({...touched, [field]: true});
    }

    const debouncedFormState = useDebouncedValue(localFormState, FORM_STATE_DEBOUNCE_MS);

    useEffect(() => {
        onChange(debouncedFormState);
    }, [debouncedFormState, onChange]);

    const currentAge = parseIntOrNull(debouncedFormState.currentAge);
    const retirementAge = parseIntOrNull(debouncedFormState.retirementAge);
    const retirementAgeError = getRequiredError("retirementAge", debouncedFormState.retirementAge)
        ?? (currentAge !== null && retirementAge !== null && retirementAge <= currentAge
            ? "Retirement age must be greater than current age."
            : undefined);

    const currentAgeError = getRequiredError("currentAge", debouncedFormState.currentAge);
    const currentSavingsError = getRequiredError("currentSavings", debouncedFormState.currentSavings);
    const monthlyContributionError = getRequiredError("monthlyContribution", debouncedFormState.monthlyContribution);
    const expectedAnnualReturnError = getRequiredError("expectedAnnualReturn", debouncedFormState.expectedAnnualReturn);

    return <div className="flex flex-col gap-8 w-full">
        <LabelledNumberInput
            id="currentAge"
            placeholder="Enter your current age..."
            label="Current age"
            value={localFormState.currentAge}
            onChange={(value) => setLocalFormState({...localFormState, currentAge: value})}
            onBlur={() => handleBlur("currentAge")}
            error={touched.currentAge ? currentAgeError : undefined}
            unit="Years"
        />
        <LabelledNumberInput
            id="retirementAge"
            placeholder="Enter your expected retirement age..."
            label="Retirement age"
            value={localFormState.retirementAge}
            onChange={(value) => setLocalFormState({...localFormState, retirementAge: value})}
            onBlur={() => handleBlur("retirementAge")}
            error={touched.retirementAge ? retirementAgeError : undefined}
            unit="Years"
        />
        <LabelledFloatInput
            id="currentSaving"
            placeholder="Enter your current savings..."
            label="Current savings"
            value={localFormState.currentSavings}
            onChange={(value) => setLocalFormState({...localFormState, currentSavings: value})}
            onBlur={() => handleBlur("currentSavings")}
            error={touched.currentSavings ? currentSavingsError : undefined}
            unit="ZAR"
        />
        <LabelledFloatInput
            id="monthlyContribution"
            placeholder="Enter your monthly contribution..."
            label="Monthly contribution"
            value={localFormState.monthlyContribution}
            onChange={(value) => setLocalFormState({...localFormState, monthlyContribution: value})}
            onBlur={() => handleBlur("monthlyContribution")}
            error={touched.monthlyContribution ? monthlyContributionError : undefined}
            unit="ZAR"
        />
        <LabelledFloatInput
            id="currentAge"
            placeholder="Enter your expected annual investment return..."
            label="Expected annual investment return"
            value={localFormState.expectedAnnualReturn}
            onChange={(value) => setLocalFormState({...localFormState, expectedAnnualReturn: value})}
            onBlur={() => handleBlur("expectedAnnualReturn")}
            error={touched.expectedAnnualReturn ? expectedAnnualReturnError : undefined}
            unit="%"
        />
    </div>
}

interface LabelledInputProps {
    id: string;
    label: string;
    placeholder: string;
    value: string;
    onChange: (value: string) => void;
    onBlur?: () => void;
    error?: string;
    unit: string;
}

function LabelledFloatInput(props: LabelledInputProps) {
    const {id, label, placeholder, value, onChange, onBlur, error, unit} = props;

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        if (newValue === '' || /^-?\d*\.?\d*$/.test(newValue)) {
            onChange(newValue);
        }
    }

    return <div className="flex flex-col gap-3">
        <Label htmlFor={id}>{label}<small className="text-muted">({unit})</small></Label>
        <Input type="text" placeholder={placeholder} value={value} onChange={handleChange} onBlur={onBlur} aria-invalid={!!error}/>
        {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
}

function LabelledNumberInput(props: LabelledInputProps) {
    const {id, label, placeholder, value, onChange, onBlur, error, unit} = props;

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        if (value === '') {
            onChange('');
        } else {
            const integerRegex = /^[0-9]+$/;
            if (integerRegex.test(value)) {
            const numValue = parseInt(value, 10);
            if (!isNaN(numValue)) {
                onChange(numValue.toString());
            }
            }
        }
    }

    return <div className="flex flex-col gap-3">
        <Label htmlFor={id}>{label}<small className="text-muted">({unit})</small></Label>
        <Input type="number" placeholder={placeholder} value={value} onChange={handleChange} onBlur={onBlur} aria-invalid={!!error}/>
        {error && <p className="text-sm text-destructive">{error}</p>}
    </div>
}