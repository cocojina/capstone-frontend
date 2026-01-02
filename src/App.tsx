import React, { useEffect, useState } from "react";
import axios from "axios";
import { getCookie } from "./services/cookie";
import { useDispatch } from "react-redux";
import { setUser } from "./services/userSlice/userTokenSlice";
const App = () => {
  const dispatch = useDispatch();

  // 새로고침 시 accessToken을 Redux store에 복원
  useEffect(() => {
    const token = getCookie("accessToken");
    if (token) {
      dispatch(setUser({ accessToken: token }));
    }
  }, [dispatch]);

  return <div></div>;
};

export default App;
