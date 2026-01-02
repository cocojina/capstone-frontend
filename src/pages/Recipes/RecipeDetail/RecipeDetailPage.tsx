import React, { useEffect } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  ActionWrapper,
  Container,
  Divider,
  Dot,
  Image,
  ImageFlex,
  Info,
  LeftGroup,
  List,
  ListItem,
  RankImg,
  RecipeTitle,
  RightGroup,
  Section,
  SectionTitle,
  Step,
  SubInfoRow,
  Tip,
  TitleInfo,
  TitleRow,
} from "./styled";
import { useRecipeDetailLogic } from "./hook";
import { PrimaryButton, SecondButton } from "../../../components/button/Button";
import { CommentList } from "../../../components/comment/CommentList";
import BookmarkButton from "../../../components/bookMarkButton/BookMarkButton";
import LikeButton from "../../../components/likeButton/LikeButton";
import { useIncreaseViewCountMutation } from "../../../services/recipeSlice/recipeSlice";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../store/store";
import oneImg from "../../../assets/oneLadadu.png";
import twoImg from "../../../assets/twoLadadu.png";
import threeImg from "../../../assets/threeLadadu.png";

const RecipeDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const idNum = Number(id);
  const location = useLocation();
  const rank = location.state?.rank; // ✅ 이렇게 rank 가져오기
  const dispatch = useDispatch<AppDispatch>();
  const { data, comment, handleDelete, isAuthor, refetch } =
    useRecipeDetailLogic(idNum);
  const [increaseViewCount] = useIncreaseViewCountMutation();

  const hasIncreased = React.useRef(false);

  useEffect(() => {
    if (!idNum || hasIncreased.current) return;
    const recordView = async () => {
      try {
        await increaseViewCount(idNum).unwrap();
        hasIncreased.current = true;
      } catch (error) {
        console.error("조회수 증가 실패:", error);
      }
    };
    recordView();
  }, [idNum, increaseViewCount, dispatch]);

  return (
    <Container>
      <TitleInfo>
        <TitleRow>
          {rank === 1 && <RankImg src={oneImg} alt="1위" />}
          {rank === 2 && <RankImg src={twoImg} alt="2위" />}
          {rank === 3 && <RankImg src={threeImg} alt="3위" />}
        </TitleRow>
        <SubInfoRow>
          <RecipeTitle>{data?.title}</RecipeTitle>
          <Info>{data?.authorName}</Info>
          <Dot>•</Dot>
          <Info>{data?.createdAt}</Info>
        </SubInfoRow>
      </TitleInfo>

      <ImageFlex>
        <Image
          src={
            data?.imageUrl ? `http://localhost:8080${data?.imageUrl}` : "" // 또는 기본 이미지
          }
          alt={data?.title}
        />
      </ImageFlex>
      <Section>
        <SectionTitle>재료</SectionTitle>
        <List>
          {data?.ingredients.map((items, index) => (
            <ListItem key={index}>{items.name}</ListItem>
          ))}
        </List>
      </Section>
      <Section>
        <SectionTitle>조리 방법</SectionTitle>
        {data?.instructions.map((items, index) => (
          <Step key={index}>{items.step}</Step>
        ))}
      </Section>
      <Section>
        <SectionTitle>꿀팁</SectionTitle>
        <Tip style={{ whiteSpace: "pre-wrap" }}>{data?.tips}</Tip>
      </Section>
      <Divider />
      <ActionWrapper>
        <LeftGroup>
          {isAuthor && (
            <>
              <PrimaryButton
                size="s"
                onClick={() => navigate(`/recipe/update/${idNum}`)}
              >
                수정하기
              </PrimaryButton>

              <SecondButton size="s" onClick={handleDelete}>
                삭제하기
              </SecondButton>
            </>
          )}
        </LeftGroup>

        <RightGroup>
          <LikeButton recipeId={idNum} />
          <BookmarkButton recipeId={idNum} />
        </RightGroup>
      </ActionWrapper>

      <CommentList
        recipeId={idNum}
        refetch={refetch}
        comments={comment}
        onAddComment={function (content: string): void {
          throw new Error("Function not implemented.");
        }}
        onAddReply={function (parentId: number, content: string): void {
          throw new Error("Function not implemented.");
        }}
      />
    </Container>
  );
};

export default RecipeDetailPage;
