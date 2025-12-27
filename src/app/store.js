import { configureStore } from "@reduxjs/toolkit";
import foodReducer from "../features/food/foodSlice";
import cartReducer from "../features/cart/cartSlice";
import reviewsReducer from "../features/reviews/reviewsSlice";

export const store = configureStore({
  reducer: {
    food: foodReducer,
    cart: cartReducer,
    reviews: reviewsReducer
  },
});
