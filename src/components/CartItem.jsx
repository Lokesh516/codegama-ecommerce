import React from "react";
import { useDispatch } from "react-redux";
import { increaseQty, decreaseQty, removeFromCart } from "../redux/cartSlice";
import "./CartItem.css";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} className="cart-image" />

      <div className="cart-details">
        <div className="cart-main">
          <div className="cart-info">
            <span className="cart-title">{item.title}</span>
          </div>

          <div className="cart-controls">
            <button
              className="qty-btn"
              onClick={() => dispatch(decreaseQty(item.id))}
            >
              -
            </button>
            <span className="qty">{item.quantity}</span>
            <button
              className="qty-btn"
              onClick={() => dispatch(increaseQty(item.id))}
            >
              +
            </button>
          </div>

          <button
            className="remove-btn"
            onClick={() => dispatch(removeFromCart(item.id))}
          >
            Remove
          </button>
        </div>

        <div className="cart-total">
          Total: ${(item.price * item.quantity).toFixed(2)}
        </div>
      </div>
    </div>
  );
}
