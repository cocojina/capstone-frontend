import styled from "styled-components";
import { LargeTitle, SubTitle } from "../../components/title/Title";
import { Body1Semi, Body2, Heading } from "../../components/text/Text";
import { theme } from "../../styles/theme";
import { PrimaryButton } from "../../components/button/Button";

/**
 * DefaultPage Style
 */

export const Container = styled.div`
  margin: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  color: #555;
`;

export const Message = styled(Heading)`
  margin-top: -1rem;
  /* font-size: 1.1rem; */
  color: ${theme.colors.subText1};
`;

/**
 * MyPage Style
 */
export const MyPageLayout = styled.div`
  max-width: 120rem;
  margin: 11rem auto 20rem auto;
`;

export const Title = styled(SubTitle)``;

export const ListGrid = styled.article`
  display: grid;
  grid-template-columns: 20.8rem 1fr;
  grid-gap: 10rem;
`;
export const ListHeader = styled.div`
  width: 100%;
  grid-column: 1 / 3;
`;
export const ListSidebar = styled.aside`
  width: 100%;
  grid-column: 1 / 2;
`;
export const ListContent = styled.section<{ existGap?: boolean }>`
  width: 100%;
  grid-column: 2 / 3;

  display: flex;
  flex-direction: column;
  gap: ${(props) => (props.existGap ? "2rem" : 0)};
`;
export const DeleteUserText = styled(Body2)`
  color: ${theme.colors.subText1};
  padding-left: 2.4rem;
  cursor: pointer;
`;
export const ChangeBtn = styled(PrimaryButton).attrs({ size: "l" })`
  margin: auto;
  margin-top: 8rem;
`;
