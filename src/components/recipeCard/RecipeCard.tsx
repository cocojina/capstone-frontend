import styled from "styled-components";
import { Heading } from "../text/Text";
import { RecipeCardProps } from "./types";
import logoImg from "../../assets/Logo_white_color.png";
import oneImg from "../../assets/oneLadadu.png";
import twoImg from "../../assets/twoLadadu.png";
import threeImg from "../../assets/threeLadadu.png";
import { theme } from "../../styles/theme";
import { Link } from "react-router-dom";

const RecipeTitleFlex = styled.div<{ rank?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: ${({ rank }) => (rank ? "flex-start" : "center")};
  gap: 0.5rem;
  width: 100%;
  padding: 1rem;
`;
const RecipeTitle = styled(Heading)`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`;

const RankImg = styled.img`
  width: 25%;
`;
const RecipeFlex = styled.div`
  width: 25rem;
  border: 1px solid ${theme.colors.mainColor};
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
  padding: 1.2rem;
  &:hover {
    transform: translateY(-0.4rem);
    cursor: pointer;
  }

  &:hover ${RecipeTitle} {
    color: ${theme.colors.mainColor};
  }
`;

const RecipeImg = styled.img`
  width: 100%;
  height: 20rem;
  object-fit: cover; //이미지 비율 유지, 잘라도 틀을 꽉 채움
  border-radius: 0.8rem;
`;

const Divider = styled.hr`
  width: 90%;
  margin: 0 auto;
  border: none;
  border-top: 1px solid #ddd;
`;

const RecipeCard = ({ img, title, id, rank }: RecipeCardProps) => {
  return (
    <Link
      to={`/recipe/${id}`}
      state={{ rank }} // ✅ rank를 같이 넘김
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <RecipeFlex>
        <RecipeImg src={img || logoImg} />
        <Divider />
        <RecipeTitleFlex rank={!!rank && rank <= 3}>
          {rank === 1 && <RankImg src={oneImg} />}
          {rank === 2 && <RankImg src={twoImg} />}
          {rank === 3 && <RankImg src={threeImg} />}

          <RecipeTitle>{title}</RecipeTitle>
        </RecipeTitleFlex>
      </RecipeFlex>
    </Link>
  );
};

export default RecipeCard;
