import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../features/cart/cartSlice";
import "./Cart.css";

function Cart() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your cart is empty 🛒</h2>
        <p>Add items from the menu to see them here.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2 className="cart-title">Your Cart</h2>

      <div className="cart-list">
        {cart.map((item) => (
          <div key={item.idMeal} className="cart-item">
            <img src={item.strMealThumb} alt={item.strMeal} />

            <div className="cart-info">
              <h4>{item.strMeal}</h4>
              <p>Fresh & delicious meal</p>
            </div>

            <button
              className="cart-remove"
              onClick={() => dispatch(removeFromCart(item.idMeal))}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cart;
