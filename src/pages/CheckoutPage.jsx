import React, { useState } from "react";
import CheckoutStep1 from "../components/CheckoutStep1";
import CheckoutStep2 from "../components/CheckoutStep2";
import CheckoutStep3 from "../components/CheckoutStep3";
import CheckoutStep4 from "../components/CheckoutStep4";
import Navbar from "../components/Navbar";
import "./CheckoutPage.css";

export default function CheckoutPage() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    name: "",
    email: "",
    mobile: "",
    deliveryLine1: "",
    deliveryLine2: "",
    deliveryCity: "",
    deliveryPostal: "",
    billingLine1: "",
    billingLine2: "",
    billingCity: "",
    billingPostal: ""
  });
  const [errors, setErrors] = useState({});

  const validateStep = () => {
    const newErrors = {};

    if (step === 1) {
      if (!data.name.trim()) newErrors.name = "Name is required";
      if (!data.email.trim()) newErrors.email = "Email is required";
      if (!data.mobile.trim()) newErrors.mobile = "Mobile is required";
    }

    if (step === 2) {
      if (!data.deliveryLine1.trim()) newErrors.deliveryLine1 = "Address Line 1 is required";
      if (!data.deliveryLine2.trim()) newErrors.deliveryLine2 = "Address Line 2 is required";
      if (!data.deliveryCity.trim()) newErrors.deliveryCity = "City is required";
      if (!data.deliveryPostal.trim()) newErrors.deliveryPostal = "Postal Code is required";
    }

    if (step === 3) {
      if (!data.billingLine1.trim()) newErrors.billingLine1 = "Address Line 1 is required";
      if (!data.billingLine2.trim()) newErrors.billingLine2 = "Address Line 2 is required";
      if (!data.billingCity.trim()) newErrors.billingCity = "City is required";
      if (!data.billingPostal.trim()) newErrors.billingPostal = "Postal Code is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStep(step + 1);
  };

  const prevStep = () => setStep(step - 1);

  return (
    <div className="checkout-page">
      <Navbar />

      {step === 1 && <CheckoutStep1 data={data} setData={setData} errors={errors} />}
      {step === 2 && <CheckoutStep2 data={data} setData={setData} errors={errors} />}
      {step === 3 && <CheckoutStep3 data={data} setData={setData} errors={errors} />}
      {step === 4 && <CheckoutStep4 data={data} />}

      <div className="checkout-buttons">
        {step > 1 && <button className="back" onClick={prevStep}>Back</button>}
        {step < 4 && <button className="next" onClick={nextStep}>Next</button>}
      </div>
    </div>
  );
}
