import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectUser, logout } from "../../services/userSlice/userTokenSlice";
import { useNavigate } from "react-router-dom";

const useLogoutLogic = () => {
  const { accessToken } = useSelector(selectUser);
  const dispatch = useDispatch();
  const [keyword, setKeyword] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
  };

  const checkAccessToken = () => {
    if (accessToken === undefined) {
      alert("로그인 후 이용하실 수 있습니다.");
    }
  };

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (keyword.trim()) {
      navigate(`/recipes?name=${encodeURIComponent(keyword)}`);
    }
  };

  return {
    accessToken,
    handleLogout,
    checkAccessToken,
    keyword,
    setKeyword,
    handleSearch,
  };
};

export default useLogoutLogic;
