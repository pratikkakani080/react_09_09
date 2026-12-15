import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItem: JSON.parse(localStorage.getItem("cart")) || [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.cartItem = action.payload;
    },
  },
});

// `postAdded` creates actions with type "posts/postAdded"
export const { addToCart } = cartSlice.actions;
export default cartSlice.reducer;
