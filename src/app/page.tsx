
'use client';

import { useEffect, useState } from 'react';
import StepMobile from './components/steps/StepMobile';
import StepOtp from './components/steps/StepOtp';
import StepEmail from './components/steps/StepEmail'

const Homepage = () => {
  const [currentStep, setCurrentStep] = useState("mobile");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const[otp,setOtp]=useState("");
  const[email, setEmail]=useState("");

  useEffect(() => {
    console.log("#mob: ", mobile);
  })


  //Helper functions to decide current step
  function determineCurrentStep () {
    switch(currentStep) {
      case "mobile":
        return <StepMobile 
          mobile={mobile}
          setMobile={setMobile}
          error={error}
          handleMobileContinue={handleMobileContinue}
        />

      case "otp": 
        return <StepOtp 
        otp={otp}
        setOtp={setOtp}
        error={error}
        handleOtpContinue={handleOtpContinue}
        
        />
      
      case "email":
        return<StepEmail
        email={setEmail}
        error={error}
        handleEmailContinue={handleEmailContinue}
        />
      
    }
  }

  //VALIDATION FOR MOBILE NUMBER

  

  function handleMobileContinue () {
    if (mobile.length != 10) {
      setError("mobile not valid");
    } else {
      setError("");
      setCurrentStep("otp");//go to otp
    }
    
  }

  //VALIDATION FOR OTP(6 digits only)

  function handleOtpContinue(){
    if(otp.length!==6){
      setError("OTP must be 6 digits");
      return;
    }else{
      setError("");
      setCurrentStep("email");//go to email
    }
  }

  //VALIDATION FOR EMAIL
function handleEmailContinue  () {
  if(!email){
    setError("email is required");
    return;
  }else{
    setError("")
    setCurrentStep("")
  }
    
  }



  return (
    <div >
      <div className='bg-blue-700'>
        Login Page
      </div>

      {determineCurrentStep()}
      {/* <StepOtp/> */}
      
    
    </div>
  );
};

export default Homepage;
