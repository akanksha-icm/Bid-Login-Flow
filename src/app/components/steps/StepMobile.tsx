"use client";

import Button from "../../ui/Button";
import Input from "../../ui/Input";
import { isValidMobile } from "../../utils/validators";

//  Create type for props
type StepMobileProps = {
  mobile: string;
  setMobile: (arg0: string) => void
  error?: string;
  handleMobileContinue: () => void;
};

// PASS THE PROPS INSIDE THE FUNCTION 
export default function StepMobile({ mobile, setMobile, error, handleMobileContinue }: StepMobileProps) {

  return (
    <div className="max-w-sm mx-auto flex flex-col gap-4">
      <p>please enter your mobile number</p>
      <Input
        label="Mobile Number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        placeholder="Enter mobile"
      />

      {error && (
        <p className="text-red-500 text-sm">Invalid mobile number</p>
      )}

      <Button  onClick={handleMobileContinue}>
        Continue
      </Button>
    </div>
  );
}
