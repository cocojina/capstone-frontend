import React, { useState } from "react";
import {
  DivideDiv,
  GrayNav,
  HeaderWrapper,
  Logo,
  Nav,
  NavItem,
  RightSection,
  SearchIcon,
  SearchInput,
  SearchWrapper,
  UserIcon,
} from "./styled";
import { Link } from "react-router-dom";
import headerLogo from "../../assets/header_logo.png";
import useLogoutLogic from "./hook";

const Header = () => {
  const {
    accessToken,
    handleLogout,
    checkAccessToken,
    keyword,
    setKeyword,
    handleSearch,
  } = useLogoutLogic();

  return (
    <HeaderWrapper>
      <Link to={"/recipes"}>
        <Logo src={headerLogo} />
      </Link>
      <Nav>
        <Link to={"/aiRecipe"}>
          <NavItem>ai recipe</NavItem>
        </Link>
        <Link to={"/recipes"}>
          <NavItem>community</NavItem>
        </Link>
        <form onSubmit={handleSearch}>
          <SearchWrapper>
            <SearchInput
              placeholder="레시피 검색..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <button
              type="submit"
              style={{ padding: 0, border: "none", background: "none" }}
            >
              <SearchIcon />
            </button>
          </SearchWrapper>
        </form>
      </Nav>
      <RightSection>
        {accessToken ? (
          <Link to={"/recipes/new"}>
            <GrayNav>글쓰기</GrayNav>
          </Link>
        ) : (
          <Link to={"/login"} onClick={checkAccessToken}>
            <GrayNav>글쓰기</GrayNav>
          </Link>
        )}

        <DivideDiv />

        {accessToken ? (
          <Link to={"/recipes"} onClick={handleLogout}>
            <GrayNav>로그아웃</GrayNav>
          </Link>
        ) : (
          <Link to={"/login"}>
            <GrayNav>로그인</GrayNav>
          </Link>
        )}

        <Link to={"/mypage/SAVERECIPE"}>
          <UserIcon />
        </Link>
      </RightSection>
    </HeaderWrapper>
  );
};

export default Header;
