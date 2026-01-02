import styled, { keyframes } from "styled-components";
import { SubTitle } from "../../../components/title/Title";
import { theme } from "../../../styles/theme";

// 🏆 살짝 통통 튀는 트로피 애니메이션
export const bounce = keyframes`
  0%, 100% {
    transform: translateY(0) rotate(-10deg);
  }
  50% {
    transform: translateY(-5px) rotate(10deg);
  }
`;

export const TitleWrapper = styled.div`
  position: relative;
  display: inline-block;
  text-align: center;
  margin-top: 2rem;
  margin-bottom: 1rem;

  img {
    position: absolute;
    left: -18rem; /* 제목 왼쪽으로 위치 조정 */
    top: -18%;
    transform: translateY(-50%);
    width: 10rem;
    height: auto;
    animation: ${bounce} 2.5s infinite ease-in-out;
  }
`;

const WelcomeText = styled(SubTitle)`
  text-align: center;
  margin-bottom: 1rem;
`;
const IntroText = styled.div`
  ${theme.typography.body1semi}
  text-align: center;
  margin-bottom: 5rem;
`;
const RecipeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3x3 배치 */
  gap: 4rem 1rem; /* 세로 2rem, 가로 1rem */
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
  box-sizing: border-box;
  place-items: center;
`;

export const SortBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 3rem;
`;

export const SortButton = styled.button<{ active?: boolean }>`
  background-color: ${({ active }) =>
    active ? theme.colors.mainColor : "transparent"};
  color: ${({ active }) => (active ? "#fff" : theme.colors.subText1)};
  border: 1px solid ${theme.colors.mainColor};
  border-radius: 2rem;
  padding: 0.6rem 1.4rem;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: ${({ active }) =>
      active ? theme.colors.mainColor : "rgba(255, 154, 0, 0.1)"};
    color: ${({ active }) => (active ? "#fff" : theme.colors.mainColor)};
  }
`;

export const TabBar = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 2rem;
`;

export const TabButton = styled.button<{ active?: boolean }>`
  background: none;
  border: none;
  font-size: 1.2rem;
  font-weight: ${({ active }) => (active ? "700" : "500")};
  color: ${({ active }) =>
    active ? theme.colors.mainColor : theme.colors.subText1};
  border-bottom: ${({ active }) =>
    active ? `2px solid ${theme.colors.mainColor}` : "2px solid transparent"};
  padding-bottom: 0.4rem;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    color: ${theme.colors.mainColor};
  }
`;

export { WelcomeText, IntroText, RecipeGrid };
