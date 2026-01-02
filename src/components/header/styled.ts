import styled, { css } from "styled-components";
import { theme } from "../../styles/theme";
import { FaUserCircle } from "react-icons/fa";
import { Body1, Body3 } from "../text/Text";
import { FiSearch } from "react-icons/fi"; // 검색 아이콘

export const HeaderWrapper = styled.header`
  width: 100%;
  height: 7.2rem;
  /* background-color: ${theme.colors.subColor1}; */
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4rem;
  box-sizing: border-box;
  position: sticky;
  top: 0;
  z-index: 1000;
  background-color: #fff; /* 헤더가 투명하면 밑에 본문이 비쳐서 겹쳐보임 */
`;

export const Logo = styled.img`
  width: 10rem;
  height: auto;
  margin-top: 1rem;
  margin-right: 2rem;
`;

export const Nav = styled.nav`
  display: flex;
  gap: 2.4rem;
  align-items: center;
`;

export const NavItem = styled(Body1)`
  color: ${theme.colors.mainColor};
  text-decoration: none;
  font-weight: 500;
  position: relative;

  &:hover {
    opacity: 0.85;
  }
`;
export const SearchWrapper = styled.div`
  position: relative;
  width: 25rem;
`;

export const SearchInput = styled.input`
  ${theme.typography.body3}
  width: 25rem;
  margin-top: 0.7rem;
  border-radius: 1.5rem;
  border: 0.2rem solid ${theme.colors.mainColor}; // border 전체 지정
  outline: none;
  padding: 1rem;
  padding-right: 4rem;
  &:focus {
    border: 0.2rem solid ${theme.colors.mainColor}; // border 전체 지정
  }
`;

export const SearchIcon = styled(FiSearch as React.ComponentType)`
  position: absolute;
  right: 1.3rem; /* input 오른쪽에 딱 붙게 */
  top: 58%;
  transform: translateY(-57%);
  font-size: 2rem;
  color: ${theme.colors.mainColor};
  cursor: pointer;
`;
export const RightSection = styled.div`
  display: flex;
  align-items: center;
  color: #fff;
  margin-left: auto;
`;

export const UserIcon = styled(FaUserCircle as React.ComponentType)`
  /* size: 28; */

  width: 3.5rem;
  height: 3.5rem;
  color: ${theme.colors.mainColor};
  cursor: pointer;
  transition: opacity 0.2s ease;
  margin-left: 1.5rem;

  &:hover {
    opacity: 0.8;
  }
`;

export const GrayNav = styled(Body3)`
  color: ${theme.colors.subText2};

  &:hover {
    opacity: 0.8;
  }
`;

export const DivideDiv = styled.div`
  width: 1px;
  height: 2rem;
  margin: 0 1.5rem;
  border-left: 1px solid ${theme.colors.subText2};
`;
