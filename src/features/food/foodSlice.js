import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export const fetchMeals = createAsyncThunk(
  "food/fetchMeals",
  async () => {
    const res = await axios.get(`${BASE_URL}/search.php?s=`);
    return res.data.meals || [];
  }
);

export const fetchMealById = createAsyncThunk(
  "food/fetchMealById",
  async (id) => {
    const res = await axios.get(`${BASE_URL}/lookup.php?i=${id}`);
    return res.data.meals[0];
  }
);

const foodSlice = createSlice({
  name: "food",
  initialState: {
    meals: [],
    selectedMeal: null,
    loading: false,
    error: null,
  },
  reducers: {
    clearSelectedMeal: (state) => {
      state.selectedMeal = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMeals.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMeals.fulfilled, (state, action) => {
        state.loading = false;
        state.meals = action.payload;
      })
      .addCase(fetchMeals.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load meals";
      })
      .addCase(fetchMealById.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMealById.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedMeal = action.payload;
      });
  },
});

export const { clearSelectedMeal } = foodSlice.actions;
export default foodSlice.reducer;
