import { createSlice } from "@reduxjs/toolkit";
// eslint-disable-next-line import/no-cycle
import { RootState } from "../../store/store";
import { removeCookie, setCookie } from "../cookie";

type InitialState = {
  accessToken: string | undefined;
};

const initialState: InitialState = {
  accessToken: undefined,
};

export const userTokenSlice = createSlice({
  name: "userToken",
  initialState,
  reducers: {
    setUser: (state, actions) => {
      const { accessToken } = actions.payload;

      return { ...state, accessToken };
    },
    logout: (state) => {
      removeCookie("accessToken");
      return { ...state, accessToken: undefined };
    },
  },
});

export const { setUser, logout } = userTokenSlice.actions;
export const selectUser = (state: RootState): InitialState => state.userToken;

export default userTokenSlice.reducer;
