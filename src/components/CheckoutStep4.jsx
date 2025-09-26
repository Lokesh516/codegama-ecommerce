import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { deductMoney } from "../redux/walletSlice";
import { clearCart } from "../redux/cartSlice";
import "./CheckoutStep4.css";

export default function CheckoutStep4({ data, onCheckout }) {
  const cartItems = useSelector(state => state.cart.items);
  const total = cartItems.reduce((acc, item) => acc + item.price, 0);
  const walletBalance = useSelector(state => state.wallet.balance);
  const dispatch = useDispatch();

  const handleConfirm = () => {
    if (walletBalance >= total) {
      dispatch(deductMoney(total));
      dispatch(clearCart());
      alert(`Checkout successful! $${total.toFixed(2)} deducted from wallet.`);
      onCheckout();
    } else {
      alert("Insufficient wallet balance!");
    }
  };

  return (
    <div className="checkout-step">
      <h2>Step 4: Review & Confirm</h2>
      <h3>Personal Info:</h3>
      <p>{data.name}, {data.email}, {data.mobile}</p>

      <h3>Delivery Address:</h3>
      <p>{data.deliveryLine1}, {data.deliveryLine2}, {data.deliveryCity}, {data.deliveryPostal}</p>

      <h3>Billing Address:</h3>
      <p>{data.billingLine1}, {data.billingLine2}, {data.billingCity}, {data.billingPostal}</p>

      <h3>Cart Total: ${total.toFixed(2)}</h3>
      <h3>Wallet Balance: ${walletBalance.toFixed(2)}</h3>

      <button onClick={handleConfirm}>Confirm & Pay</button>
    </div>
  );
}
