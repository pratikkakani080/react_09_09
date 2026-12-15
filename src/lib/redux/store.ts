import { configureStore } from '@reduxjs/toolkit'
import myReducer from "./slices/mySlice";
import cartReducer from "./slices/cartSlice";

export const store = configureStore({
  reducer: {
    // Add the generated reducer as a specific top-level slice
    my: myReducer,
    cart: cartReducer
  },
})
