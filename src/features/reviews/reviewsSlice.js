import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  reviewsByMeal: {},
};

const reviewsSlice = createSlice({
  name: "reviews",
  initialState,
  reducers: {
    addReview: (state, action) => {
      const { mealId, rating, text } = action.payload;

      if (!state.reviewsByMeal[mealId]) {
        state.reviewsByMeal[mealId] = [];
      }

      state.reviewsByMeal[mealId].push({ rating, text });
    },
  },
});

export const { addReview } = reviewsSlice.actions;
export default reviewsSlice.reducer;
