import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Header() {
  const cart = useSelector((state) => state.cart);

  return (
    <header>
      <h2>🍽️ Food Fusion</h2>
      <nav>
        <Link to="/">Home</Link>{" | "}
        <Link to="/menu">Menu</Link>{" | "}
        <Link to="/cart">Cart ({cart.length})</Link>
      </nav>
    </header>
  );
}

export default Header;
