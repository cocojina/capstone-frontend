import { FaBookmark, FaHeart } from "react-icons/fa";
import styled from "styled-components";
import { theme } from "../../../styles/theme";
import { SubTitle } from "../../../components/title/Title";
import {
  Body3,
  Body3Semi,
  Heading,
  Small,
} from "../../../components/text/Text";

export const StyledHeart = styled(FaHeart as React.ComponentType)<{
  color: string;
}>`
  width: 24px;
  height: 24px;
  color: ${({ color }) => color};
  transition: color 0.2s ease;
  cursor: pointer;
`;

export const Container = styled.div`
  max-width: 80rem;
  margin: 2rem auto;
  padding: 2rem;
  /* background: #fff8f0; */
  background: ${theme.colors.subColor2};
  border-radius: 16px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

export const TitleInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  margin-bottom: 1.5rem;
`;

export const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;

export const RankImg = styled.img`
  width: 10rem;
  height: auto;
`;

export const RecipeTitle = styled(SubTitle)`
  color: ${theme.colors.mainColor};
`;

export const SubInfoRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 0.5rem;
`;

export const Info = styled(Small)`
  color: ${theme.colors.subText1};
`;

export const Dot = styled.span`
  color: ${theme.colors.subText1};
`;
export const ImageFlex = styled.div`
  display: flex;
  justify-content: center;
`;

export const Image = styled.img`
  width: 80%;
  max-height: 60vh; // 뷰포트 높이의 60%까지만
  object-fit: contain;
  border-radius: 1.2rem;
  margin-bottom: 1.5rem;
`;

export const Section = styled.div`
  margin-bottom: 2rem;
`;

export const SectionTitle = styled(Heading)`
  color: ${theme.colors.subText1};
  margin-bottom: 0.5rem;
`;

export const List = styled.ul`
  list-style: none;
  padding-left: 1.5rem;
`;

export const ListItem = styled.li`
  position: relative;
  margin-bottom: 0.5rem;
  ${theme.typography.body3}
  color : ${theme.colors.subText1};
  &::before {
    content: "-";
    position: absolute;
    left: -1rem;
    /* color: #d2691e; */
  }
`;

export const Step = styled.li`
  padding-left: 1rem;
  list-style-type: decimal;
  margin: 0 0 0.8rem 2.5rem;
  margin-bottom: 0.8rem;
  line-height: 1.6;
  ${theme.typography.body2}
  color : ${theme.colors.subText1};
`;

export const Tip = styled.p`
  padding-left: 1rem;
  margin-bottom: 0.8rem;
  line-height: 1.6;
  ${theme.typography.body2}
  color : ${theme.colors.subText1};
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${theme.colors.subText1};
  margin: 2rem 0 1rem 0;
`;

export const ActionWrapper = styled.div`
  display: flex;
  justify-content: space-between; /* 양 끝으로 배치 */
  align-items: center;
  margin-top: 1rem;
`;

export const LeftGroup = styled.div`
  display: flex;
  gap: 1rem;
`;

export const RightGroup = styled.div`
  margin-right: 1rem;
  display: flex;
  gap: 0.5rem;
`;
