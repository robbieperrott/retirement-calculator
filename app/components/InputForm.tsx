"use client"

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChangeEvent, useEffect, useRef, useState } from "react";
import { parseIntOrNull } from "../utils";

const FORM_STATE_DEBOUNCE_MS = 500;

function useDebouncedValue<T>(value: T, delayMs: number): [T, () => void] {
    const [debouncedValue, setDebouncedValue] = useState(value);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        timeoutRef.current = setTimeout(() => setDebouncedValue(value), delayMs);
        return () => clearTimeout(timeoutRef.current!);
    }, [value, delayMs]);

    const flush = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        setDebouncedValue(value);
    }

    return [debouncedValue, flush];
}

const FIELD_NAMES: Record<keyof InputFormState, string> = {
    currentAge: "current age",
    retirementAge: "retirement age",
    currentSavings: "current savings",
    monthlyContribution: "monthly contribution",
    expectedAnnualReturn: "expected annual investment return",
}

type InputFormField = {
    value: string;
    isValid: boolean;
}

export type InputFormState = {
    currentAge: InputFormField;
    retirementAge: InputFormField;
    currentSavings: InputFormField;
    monthlyContribution: InputFormField;
    expectedAnnualReturn: InputFormField;
}

export const initialFormState: InputFormState = {
    currentAge: { value: '', isValid: true },
    retirementAge: { value: '', isValid: true },
    currentSavings: { value: '', isValid: true },
    monthlyContribution: { value: '', isValid: true },
    expectedAnnualReturn: { value: '', isValid: true },
}

function getFieldError(field: keyof InputFormState, formState: InputFormState): string | undefined {
    if (formState[field].value === "") {
        return `Please enter your ${FIELD_NAMES[field]} above.`;
    }
    if (field === "retirementAge") {
        const currentAge = parseIntOrNull(formState.currentAge.value);
        const retirementAge = parseIntOrNull(formState.retirementAge.value);
        if (currentAge !== null && retirementAge !== null && retirementAge <= currentAge) {
            return "Retirement age must be greater than current age.";
        }
    }
    return undefined;
}

function validateFormState(formState: InputFormState): InputFormState {
    const fields = Object.keys(formState) as (keyof InputFormState)[];
    return fields.reduce((validated, field) => ({
        ...validated,
        [field]: {
            value: formState[field].value,
            isValid: getFieldError(field, formState) === undefined,
        },
    }), {} as InputFormState);
}

interface InputsProps {
    formState: InputFormState;
    onChange: (formState: InputFormState) => void;
}

export default function InputForm(props: InputsProps) {
    const {onChange} = props;
    const [localFormState, setLocalFormState] = useState<InputFormState>(props.formState);
    const [touched, setTouched] = useState<Partial<Record<keyof InputFormState, boolean>>>({});

    const [debouncedFormState, flushDebouncedFormState] = useDebouncedValue(localFormState, FORM_STATE_DEBOUNCE_MS);

    const handleBlur = (field: keyof InputFormState) => {
        flushDebouncedFormState();
        setTouched({...touched, [field]: true});
    }

    const handleFieldChange = (field: keyof InputFormState, value: string) => {
        setLocalFormState({...localFormState, [field]: {...localFormState[field], value}});
    }

    useEffect(() => {
        onChange(validateFormState(debouncedFormState));
    }, [debouncedFormState, onChange]);

    const currentAgeError = touched.currentAge ? getFieldError("currentAge", debouncedFormState) : undefined;
    const retirementAgeError = touched.retirementAge ? getFieldError("retirementAge", debouncedFormState) : undefined;
    const currentSavingsError = touched.currentSavings ? getFieldError("currentSavings", debouncedFormState) : undefined;
    const monthlyContributionError = touched.monthlyContribution ? getFieldError("monthlyContribution", debouncedFormState) : undefined;
    const expectedAnnualReturnError = touched.expectedAnnualReturn ? getFieldError("expectedAnnualReturn", debouncedFormState) : undefined;

    return <div className="flex flex-col gap-8 w-full">
        <LabelledNumberInput
            id="currentAge"
            placeholder="Enter your current age..."
            label="Current age"
            value={localFormState.currentAge.value}
            onChange={(value) => handleFieldChange("currentAge", value)}
            onBlur={() => handleBlur("currentAge")}
            error={currentAgeError}
            unit="Years"
        />
        <LabelledNumberInput
            id="retirementAge"
            placeholder="Enter your expected retirement age..."
            label="Retirement age"
            value={localFormState.retirementAge.value}
            onChange={(value) => handleFieldChange("retirementAge", value)}
            onBlur={() => handleBlur("retirementAge")}
            error={retirementAgeError}
            unit="Years"
        />
        <LabelledFloatInput
            id="currentSaving"
            placeholder="Enter your current savings..."
            label="Current savings"
            value={localFormState.currentSavings.value}
            onChange={(value) => handleFieldChange("currentSavings", value)}
            onBlur={() => handleBlur("currentSavings")}
            error={currentSavingsError}
            unit="ZAR"
        />
        <LabelledFloatInput
            id="monthlyContribution"
            placeholder="Enter your monthly contribution..."
            label="Monthly contribution"
            value={localFormState.monthlyContribution.value}
            onChange={(value) => handleFieldChange("monthlyContribution", value)}
            onBlur={() => handleBlur("monthlyContribution")}
            error={monthlyContributionError}
            unit="ZAR"
        />
        <LabelledFloatInput
            id="currentAge"
            placeholder="Enter your expected annual investment return..."
            label="Expected annual investment return"
            value={localFormState.expectedAnnualReturn.value}
            onChange={(value) => handleFieldChange("expectedAnnualReturn", value)}
            onBlur={() => handleBlur("expectedAnnualReturn")}
            error={expectedAnnualReturnError}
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
