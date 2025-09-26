import React from "react";
import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import Navbar from "../components/Navbar";
import "./CartPage.css";

export default function CartPage() {
  const cartItems = useSelector(state => state.cart.items);

  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="cart-page">
      <Navbar />
      <h2>Your Cart</h2>
      <div className="cart-items-container">
        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cartItems.map(item => <CartItem key={item.id} item={item} />)
        )}
      </div>
      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}
