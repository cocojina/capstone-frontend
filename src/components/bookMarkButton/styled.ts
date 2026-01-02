import { FaBookmark } from "react-icons/fa";
import styled from "styled-components";

export const StyledBookMark = styled(FaBookmark as React.ComponentType)<{
  liked: boolean | undefined;
}>`
  width: 24px;
  height: 24px;
  color: ${({ liked }) => (liked ? "black" : "gray")};
  /* transition: color 0.1s ease; */
  cursor: pointer;
`;
