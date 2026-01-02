import { FaHeart } from "react-icons/fa";
import styled from "styled-components";
import { theme } from "../../styles/theme";

export const LikeWrapper = styled.button`
  border: none;
  background: none;
  cursor: pointer;
`;

export const StyledHeart = styled(FaHeart as React.ComponentType)<{
  $liked: boolean | undefined;
}>`
  width: 24px;
  height: 24px;
  color: ${({ $liked }) => ($liked ? `${theme.colors.mainColor}` : "gray")};
  /* transition: color 0.1s ease; */
  cursor: pointer;
`;

export const Count = styled.span`
  /* font-size: 0.9rem; */
  color: ${theme.colors.subText1};
`;
