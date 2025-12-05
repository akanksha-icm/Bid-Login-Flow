"use client";
import { useState } from "react";

//create type for props
type StepOtpProps={
  otp:string;
  setOtp:(arg0:string)=>void
  error?:string;
  handleOtpContinue:()=>void;
  
}

export default function StepOtp({otp,setOtp,error,handleOtpContinue}:StepOtpProps) {

  // This is for the  stores input and update the value

  const handleSendOtp = async () => {
    return    
  };

  return (
    <div className="max-w-sm mx-auto p-4">
      <p>please enter your otp</p>

      <input
        type="text"
        placeholder="Enter OTP"
        value={otp}
        onChange={(e)=>setOtp(e.target.value)}
        className="border p-2 w-full mb-2"
      />
      {error && (
        <p className="text-red-500 text-sm">Invalid OTP</p>
      )}

      {/* {error.length ? <p>please input mobile number</p> : null} */}
      <button
        onClick={handleOtpContinue}
        className="bg-blue-500 text-white p-2 w-full"
      >
        Get OTP
      </button>

      {/* {otpSent && (
        <input
          type="text"
          placeholder="Enter OTP"
          className="border p-2 w-full mt-2"
        />
      )} */}
    </div>
  );
}
