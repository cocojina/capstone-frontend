// recipeSlice.js
import { createSlice } from "@reduxjs/toolkit";

const tempRecipeSlice = createSlice({
  name: "tempRecipe",
  initialState: {
    tempRecipe: null,
  },
  reducers: {
    setTempRecipe(state, action) {
      state.tempRecipe = action.payload;
    },
    clearTempRecipe(state) {
      state.tempRecipe = null;
    },
  },
});

export const { setTempRecipe, clearTempRecipe } = tempRecipeSlice.actions;
export default tempRecipeSlice.reducer;
