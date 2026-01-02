import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type SortType = "latest" | "views" | "likes";
export type TabType = "all" | "weekly" | "monthly";

interface RecipeFilterState {
  sortType: SortType;
  tab: TabType;
}

const initialState: RecipeFilterState = {
  sortType: "latest",
  tab: "all",
};

const recipeFilterSlice = createSlice({
  name: "recipeFilter",
  initialState,
  reducers: {
    setSortType: (state, action: PayloadAction<SortType>) => {
      state.sortType = action.payload;
    },
    setTab: (state, action: PayloadAction<TabType>) => {
      state.tab = action.payload;
    },
    resetFilter: () => initialState,
  },
});

export const { setSortType, setTab, resetFilter } = recipeFilterSlice.actions;
export default recipeFilterSlice.reducer;
