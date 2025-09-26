import React from "react";
import "./WalletTransaction.css";

export default function WalletTransaction({ txn }) {
  return (
    <div className="wallet-transaction">
      <span>{txn.type}</span>
      <span>${txn.amount}</span>
    </div>
  );
}
