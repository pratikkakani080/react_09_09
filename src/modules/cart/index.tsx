import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../lib/redux/slices/cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const [cartItem, setCartItem] = useState(
    JSON.parse(localStorage.getItem("cart")) || [],
  );

  const handleRemoveItemFromCart = (id) => {
    const updatedCart = cartItem.filter((el) => el.id !== id);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    dispatch(addToCart(updatedCart));
    setCartItem(updatedCart);
  };

  return (
    <div>
      {cartItem.map((el, i) => {
        return (
          <div key={i}>
            <h4>{el.title}</h4>
            <img src={el.thumbnail} alt="img" />
            <span>{el.price}</span>
            <button onClick={() => handleRemoveItemFromCart(el.id)}>
              Remove
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default Cart;
