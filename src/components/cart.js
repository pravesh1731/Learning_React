import React from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { clearCart, removeItem } from "./utils/cartSlice";

const cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();

  return (
    <>
      <div className="text-center m-10 p-10 font-bold">
        <h1 className="text-2xl font-bold">This is Cart Page</h1>
        <button
          onClick={() => {dispatch(clearCart())}}
          className="p-2 m-2 rounded-xl bg-amber-600 center"
        >
          Clear Cart
        </button>
    
      </div>

      <div>
        {cartItems.map((item) => (
          <div className="text-center m-2 p-2">{item}</div>
        )) }
      </div>
    </>
  );
};

export default cart;
