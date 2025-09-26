import React from "react";
import "./CheckoutStep2.css";

export default function CheckoutStep2({ data, setData, errors }) {
  return (
    <div className="checkout-step">
      <h2>Step 2: Delivery Address</h2>

      <div className="input-group">
        <input
          type="text"
          placeholder="Address Line 1"
          value={data.deliveryLine1 || ""}
          onChange={e => setData({ ...data, deliveryLine1: e.target.value })}
          className={errors?.deliveryLine1 ? "error" : ""}
        />
        {errors?.deliveryLine1 && (
          <span className="error-text">{errors.deliveryLine1}</span>
        )}
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="Address Line 2"
          value={data.deliveryLine2 || ""}
          onChange={e => setData({ ...data, deliveryLine2: e.target.value })}
          className={errors?.deliveryLine2 ? "error" : ""}
        />
        {errors?.deliveryLine2 && (
          <span className="error-text">{errors.deliveryLine2}</span>
        )}
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="City"
          value={data.deliveryCity || ""}
          onChange={e => setData({ ...data, deliveryCity: e.target.value })}
          className={errors?.deliveryCity ? "error" : ""}
        />
        {errors?.deliveryCity && (
          <span className="error-text">{errors.deliveryCity}</span>
        )}
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="Postal Code"
          value={data.deliveryPostal || ""}
          onChange={e => setData({ ...data, deliveryPostal: e.target.value })}
          className={errors?.deliveryPostal ? "error" : ""}
        />
        {errors?.deliveryPostal && (
          <span className="error-text">{errors.deliveryPostal}</span>
        )}
      </div>
    </div>
  );
}
