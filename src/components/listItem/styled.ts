import styled from "styled-components";
import { Heading } from "../text/Text";
import { ListItemDivType } from "./types";
import { theme } from "../../styles/theme";
// ListItem Layout
const ListItemLayout = styled.li`
  cursor: pointer;
  /* position: relative; */
  display: flex;
  justify-content: space-between;
  align-items: center;

  /* width: 88.8rem; */
  width: 100%;
  height: 16rem;
  padding: 0 1.3rem 0 3rem;

  border-bottom: 1px solid ${theme.colors.mainColor};

  box-sizing: border-box;
`;
const ListItemBox = styled.div`
  display: flex;
  justify-content: space-between;
  width: 88.8rem;
  height: 16rem;
  align-items: center;
  padding: 0 3rem;

  border-bottom: 1px solid ${theme.colors.mainColor};
`;

const ListItemTitle = styled(Heading)``;

const ListDiv = styled.div`
  display: flex;
  flex-direction: column;
  align-items: first baseline;
`;
const ListItemContents = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 0.6rem;
`;

const ListItemDiv = styled.div<ListItemDivType>`
  width: 1px;
  height: 2.7rem;
  margin: 0 1.5rem;
  border-left: 1px solid ${(props) => props.color || "#000"};
`;

const Thumbnail = styled.img<{ isDefault?: boolean }>`
  width: 30rem;
  height: 14rem;
  object-fit: ${({ isDefault }) => (isDefault ? "contain" : "cover")};
  border-radius: 8px;
  margin-left: 1rem;
`;
export {
  ListItemLayout,
  ListItemTitle,
  ListDiv,
  ListItemContents,
  ListItemBox,
  ListItemDiv,
  Thumbnail,
};
