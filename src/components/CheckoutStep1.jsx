import React from "react";
import "./CheckoutStep1.css";

export default function CheckoutStep1({ data, setData, errors }) {
  return (
    <div className="checkout-step1">
      <h2>Step 1: Personal Info</h2>

      <div className="input-group">
        <input
          type="text"
          placeholder="Name"
          value={data.name || ""}
          onChange={e => setData({ ...data, name: e.target.value })}
          className={errors?.name ? "error" : ""}
        />
        {errors?.name && <span className="error-text">{errors.name}</span>}
      </div>

      <div className="input-group">
        <input
          type="email"
          placeholder="Email"
          value={data.email || ""}
          onChange={e => setData({ ...data, email: e.target.value })}
          className={errors?.email ? "error" : ""}
        />
        {errors?.email && <span className="error-text">{errors.email}</span>}
      </div>

      <div className="input-group">
        <input
          type="tel"
          placeholder="Mobile"
          value={data.mobile || ""}
          onChange={e => setData({ ...data, mobile: e.target.value })}
          className={errors?.mobile ? "error" : ""}
        />
        {errors?.mobile && <span className="error-text">{errors.mobile}</span>}
      </div>
    </div>
  );
}
