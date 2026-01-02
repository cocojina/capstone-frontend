import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
// eslint-disable-next-line import/no-cycle
import apiSlice from "../services/apiSlice";
// eslint-disable-next-line import/no-named-as-default, import/no-cycle
import userTokenSlice from "../services/userSlice/userTokenSlice";
// eslint-disable-next-line import/no-cycle, import/no-named-as-default
// import modalSlice from "../services/modalSlice/modalSlice";
import recipeFilterSlice from "../services/recipeFilterSlice";
import chatSlice from "../services/chatSlice";
import tempRecipeSlice from "../services/tempRecipeSlice";

const store = configureStore({
  reducer: {
    userToken: userTokenSlice,
    recipeFilter: recipeFilterSlice,
    chat: chatSlice,
    tempRecipe: tempRecipeSlice,
    // modal: modalSlice,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(apiSlice.middleware),
});

setupListeners(store.dispatch);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
