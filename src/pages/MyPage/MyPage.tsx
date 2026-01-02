import React, { useEffect, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Filter from "../../components/filter/Filter";
import {
  Body1,
  Body3,
  Heading,
  Small,
  SmallSemi,
} from "../../components/text/Text";
import { MediumInput } from "../../components/input/Input";
import DefaultListItem from "../../components/listItem/DefaultListItem";
import {
  ChangeBtn,
  Container,
  DeleteUserText,
  ListContent,
  ListGrid,
  ListSidebar,
  Message,
  MyPageLayout,
} from "./styled";
import useMypageLogic from "./hook";
import { useSelector } from "react-redux";
import { getCookie } from "../../services/cookie";
import ladadu from "../../assets/run_ladadu.png";
import styled from "styled-components";
import oneImg from "../../assets/oneLadadu.png";
import twoImg from "../../assets/twoLadadu.png";
import threeImg from "../../assets/threeLadadu.png";
import { theme } from "../../styles/theme";

// ✅ 뱃지 카드 컴포넌트
const BadgeCard = styled.div`
  background: ${theme.colors.subColor2};
  border: 2px solid #ffe07a;
  border-radius: 16px;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
  width: 180px;
  height: 180px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  transition: transform 0.2s ease;
  /* &:hover {
    transform: translateY(-5px);
  } */
`;

const BadgeEmoji = styled.img`
  width: 12rem;
  /* height: 60px; */
  margin-bottom: 0.5rem;
`;

const BadgeDescription = styled(SmallSemi)`
  color: #555;
  line-height: 1.4;
`;

const BadgeList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  justify-content: flex-start;
`;

// ✅ 기본 안내 페이지
function DefaultPage({ type }: { type: "my" | "saved" | "badge" }) {
  const myRecipeMessages = [
    "✨ 나만의 비법 레시피를 세상과 나눠보세요!",
    "🍲 오늘의 창의력을 한 스푼, 새로운 레시피를 만들어봐요!",
    "🧑‍🍳 직접 만든 요리를 공유하면 더 즐거워요!",
    "📝 당신의 특별한 레시피를 등록해보세요!",
    "💡 “이 조합은 나만 알기 아깝다!” 싶을 때, 올려보세요 😋",
  ];

  const savedRecipeMessages = [
    "📚 마음에 드는 레시피를 저장하고 언제든 다시 꺼내보세요!",
    "🍰 취향 저격 레시피를 발견하면 💾 저장하기!",
    "🌟 눈에 띄는 레시피는 놓치지 말고 저장해두세요!",
    "💕 다음에 만들어보고 싶은 요리를 저장해보세요!",
    "😋 “이건 꼭 해봐야 해!” 싶은 레시피를 찜해두세요~",
  ];

  const badgeMessages = [
    "🏅 아직 받은 뱃지가 없어요!",
    "🍀 레시피를 올리고 랭킹에 오르면 뱃지를 획득할 수 있어요!",
    "🎯 목표를 향해 한 발짝 더! 다음 랭킹에 도전해보세요!",
  ];

  const messageList =
    type === "my"
      ? myRecipeMessages
      : type === "saved"
      ? savedRecipeMessages
      : badgeMessages;

  const randomMessage =
    messageList[Math.floor(Math.random() * messageList.length)];

  return (
    <Container>
      <img src={ladadu} alt="기본 이미지" width={250} />
      <Message>{randomMessage}</Message>
    </Container>
  );
}

function MyPage() {
  const { page } = useParams();
  const { data, getBookMarkData, getBadgeData } = useMypageLogic(); // ✅ 뱃지 데이터 훅 추가
  const navigate = useNavigate();
  const hasAlerted = useRef(false);
  const token = getCookie("accessToken");

  useEffect(() => {
    if (!token && !hasAlerted.current) {
      hasAlerted.current = true;
      alert("로그인이 필요한 페이지입니다.");
      navigate("/login");
    }
  }, [token, navigate]);

  const getBadgeImage = (badgeName: string) => {
    if (badgeName.includes("GOLD")) return oneImg;
    if (badgeName.includes("SILVER")) return twoImg;
    if (badgeName.includes("BRONZE")) return threeImg;
    return undefined; // 기본 이미지 없을 때
  };

  return (
    <MyPageLayout>
      <ListGrid>
        <ListSidebar>
          <Filter
            isMyPage
            baseUrl="mypage"
            filterList={[
              {
                title: `${data?.username}님`,
                linkList: [
                  { name: "저장한 레시피", url: "SAVERECIPE" },
                  { name: "내가 쓴 레시피", url: "MYRECIPE" },
                  { name: "라따뚜 뱃지", url: "BADGES" },
                ],
              },
            ]}
          />
        </ListSidebar>

        {/* ✅ 저장한 레시피 */}
        {page === "SAVERECIPE" ? (
          getBookMarkData && getBookMarkData.length > 0 ? (
            <ListContent>
              {getBookMarkData.map((recipe) => (
                <DefaultListItem
                  key={recipe.id}
                  id={recipe.id}
                  username={recipe.authorName}
                  title={recipe.title}
                  thumbnailUrl={recipe.imageUrl}
                  createDate={recipe.createdAt}
                />
              ))}
            </ListContent>
          ) : (
            <DefaultPage type="saved" />
          )
        ) : null}

        {/* ✅ 내가 쓴 레시피 */}
        {page === "MYRECIPE" ? (
          data?.recipes && data?.recipes.length > 0 ? (
            <ListContent>
              {data?.recipes.map((recipe) => (
                <DefaultListItem
                  key={recipe.id}
                  id={recipe.id}
                  username={recipe.authorName}
                  title={recipe.title}
                  thumbnailUrl={recipe.imageUrl}
                  createDate={recipe.createdAt}
                />
              ))}
            </ListContent>
          ) : (
            <DefaultPage type="my" />
          )
        ) : null}

        {/* ✅ 라따뚜 뱃지 */}
        {page === "BADGES" ? (
          getBadgeData && getBadgeData.length > 0 ? (
            <ListContent>
              <BadgeList>
                {getBadgeData.map((badge) => (
                  <BadgeCard key={badge.id}>
                    <Link to={`/recipe/${badge.recipeId}`}>
                      <BadgeEmoji
                        src={getBadgeImage(badge.badgeName)}
                        alt={badge.badgeName}
                      />
                    </Link>

                    <BadgeDescription>
                      {badge.description.split(" ").map((part, index) =>
                        part.includes("월간") || part.includes("주간") ? (
                          <React.Fragment key={index}>
                            <br />
                            {part}{" "}
                          </React.Fragment>
                        ) : (
                          part + " "
                        )
                      )}
                    </BadgeDescription>
                  </BadgeCard>
                ))}
              </BadgeList>
            </ListContent>
          ) : (
            <DefaultPage type="badge" />
          )
        ) : null}
        {/* {page === "BADGES" && <DefaultPage type="badge" />} */}
      </ListGrid>
    </MyPageLayout>
  );
}

export default MyPage;
