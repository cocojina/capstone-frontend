import styled, { css } from "styled-components";
import { Heading, Body3, Body1 } from "../text/Text";
import { SlArrowRight } from "react-icons/sl";
import { SlArrowDown } from "react-icons/sl";
import { theme } from "../../styles/theme";
import { FaArrowRight } from "react-icons/fa";

export const FlexBox = (direction: string) => css`
  display: flex;
  flex-direction: ${direction};
`;

export const FilterBox = styled.div<{ isMyPage: boolean }>`
  ${FlexBox("column")}
  width: 20.8rem;
  gap: ${(props) => (props.isMyPage ? "0" : "5.6rem")};
`;

export const FilterTop = styled.div`
  ${FlexBox("row")}
  justify-content: space-between;
  align-items: center;
`;

export const FilterText = styled(Heading)<{ isMyPage: boolean }>`
  display: ${(props) => (props.isMyPage ? "none" : "block")};
  font-weight: 700;
`;

export const ClearFilters = styled(Body3)<{ isMyPage: boolean }>`
  display: ${(props) => (props.isMyPage ? "none" : "block")};
  color: #696969;
  border-bottom: 0.1rem solid #696969;
  cursor: pointer;
`;

export const FilterListContainer = styled.div`
  ${FlexBox("column")}
  gap: 3.2rem;
`;

export const FilterList = styled.div`
  ${FlexBox("column")}
  gap: 2rem;
`;

export const FilterContent = styled(Body1)<{ $isSelected?: boolean }>`
  ${FlexBox("row")}
  gap: 0.2rem;
  align-items: center;
  cursor: pointer;
  color: ${(props) => (props.$isSelected ? theme.colors.mainColor : "#000")};
`;

export const RightIcon = styled(FaArrowRight as React.ComponentType)`
  width: 1.5rem;
  height: auto;
  margin-right: 1rem;
`;
