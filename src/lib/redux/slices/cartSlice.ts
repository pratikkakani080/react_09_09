import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  cartItem: JSON.parse(localStorage.getItem("cart")) || [],
  loading: false,
  products: []
};

export const fetchProducts = createAsyncThunk(
  "cart/fetchProducts",
  async () => {
    const response = await axios.get("https://dummyjson.com/products");
    return response.data;
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.cartItem = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload?.products
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
      });
  },
});

// `postAdded` creates actions with type "posts/postAdded"
export const { addToCart } = cartSlice.actions;
export default cartSlice.reducer;
