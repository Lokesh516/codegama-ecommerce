import React, { useState } from "react";
import CheckoutStep1 from "../components/CheckoutStep1";
import CheckoutStep2 from "../components/CheckoutStep2";
import CheckoutStep3 from "../components/CheckoutStep3";
import CheckoutStep4 from "../components/CheckoutStep4";
import Navbar from "../components/Navbar";
import "./CheckoutPage.css";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({});

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="checkout-page">
      <Navbar />
      {step === 1 && <CheckoutStep1 data={data} setData={setData} />}
      {step === 2 && <CheckoutStep2 data={data} setData={setData} />}
      {step === 3 && <CheckoutStep3 data={data} setData={setData} />}
      {step === 4 && <CheckoutStep4 data={data} onCheckout={() => setStep(1)} />}
      <div className="checkout-buttons">
        {step > 1 && step < 4 && (
          <button className="back" onClick={prevStep}>Back</button>
        )}
        {step < 4 && (
          <button className="next" onClick={nextStep}>Next</button>
        )}
      </div>
    </div>
  );
}
