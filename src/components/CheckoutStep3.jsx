import React from "react";
import "./CheckoutStep3.css";

export default function CheckoutStep3({ data, setData, errors }) {
  const copyDelivery = () => {
    setData({
      ...data,
      billingLine1: data.deliveryLine1,
      billingLine2: data.deliveryLine2,
      billingCity: data.deliveryCity,
      billingPostal: data.deliveryPostal,
    });
  };

  return (
    <div className="checkout-step">
      <h2>Step 3: Billing Address</h2>
      <button onClick={copyDelivery}>Same as delivery</button>

      <div className="input-group">
        <input
          type="text"
          placeholder="Address Line 1"
          value={data.billingLine1 || ""}
          onChange={e => setData({ ...data, billingLine1: e.target.value })}
          className={errors?.billingLine1 ? "error" : ""}
        />
        {errors?.billingLine1 && (
          <span className="error-text">{errors.billingLine1}</span>
        )}
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="Address Line 2"
          value={data.billingLine2 || ""}
          onChange={e => setData({ ...data, billingLine2: e.target.value })}
          className={errors?.billingLine2 ? "error" : ""}
        />
        {errors?.billingLine2 && (
          <span className="error-text">{errors.billingLine2}</span>
        )}
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="City"
          value={data.billingCity || ""}
          onChange={e => setData({ ...data, billingCity: e.target.value })}
          className={errors?.billingCity ? "error" : ""}
        />
        {errors?.billingCity && (
          <span className="error-text">{errors.billingCity}</span>
        )}
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="Postal Code"
          value={data.billingPostal || ""}
          onChange={e => setData({ ...data, billingPostal: e.target.value })}
          className={errors?.billingPostal ? "error" : ""}
        />
        {errors?.billingPostal && (
          <span className="error-text">{errors.billingPostal}</span>
        )}
      </div>
    </div>
  );
}
