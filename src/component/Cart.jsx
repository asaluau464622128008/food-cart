import React, { useEffect, useState, useContext } from "react";
import { cartContext } from "../App";
import "./Cart.css";

export const Cart = () => {
  const { cart, setCart } = useContext(cartContext);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setTotal(cart.reduce((acc, curr) => acc + parseInt(curr.amt), 0));
  }, [cart]);

  
  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
  };

  return (
    <>
      <h1>Cart Products</h1>
      <div className="cart-container">
        {cart.length === 0 ? (
          <p className="empty">Your cart is empty </p>
        ) : (
          cart.map((product) => (
            <div className="cart-product" key={product.id}>
              <button
                  className="remove-btn"
                  onClick={() => removeItem(product.id)}
                >
                  Remove Item
                </button>
              <div className="img">
                <img src={product.pic} alt="product" />
              </div>
              <div className="cart-product-details">
                <h3>{product.name}</h3>
                <p>Price Rs: {product.amt}</p>
                
              </div>
            </div>
          ))
        )}
      </div>
      <h2 className="cart-amount">Total Amount Rs: {total}</h2>
    </>
  );
};
