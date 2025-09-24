"use client"
import { useState } from "react";
import Inputs, { initialFormState, InputFormState } from "./InputForm";

export default function RetirementCalculator() {
  const [inputs, setInputs] = useState<InputFormState>(initialFormState);
  
  return <Inputs formState={inputs} onChange={setInputs}/>;
}
