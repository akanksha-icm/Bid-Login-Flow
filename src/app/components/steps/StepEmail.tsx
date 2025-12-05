import React from 'react'
import Button from "../../ui/Button"
import Input from "../../ui/Input"

//create type for props
type StepEmailProps ={
  email:string;
  setEmail:(arg0:string)=>void
  error?:string;
  handleEmailContinue:()=>void;

}

//PASS THE PROPS INSIDE THE FUNCTION
export default function StepEmail({email,setEmail,error,handleEmailContinue}:StepEmailProps)  {
  return (
    <div className='max-w-sm mx-auto flex flex-col gap-4'> 
    <p>please enter your email</p>
    <Input 
    label="email"
    value={email}
    onChange={(e)=>setEmail(e.target.value)}
    placeholder="Enter your email"
    />

    
      
    </div>
  );
}


