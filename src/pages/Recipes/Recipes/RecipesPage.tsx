import React, { useEffect } from "react";
import RecipeCard from "../../../components/recipeCard/RecipeCard";
import {
  IntroText,
  RecipeGrid,
  SortBar,
  SortButton,
  TabBar,
  TabButton,
  TitleWrapper,
  WelcomeText,
} from "./styled";
import {
  GetRecipeType,
  GetRecipeRank,
} from "../../../services/recipeSlice/types";
import {
  useGetLatestRecipeListQuery,
  useGetMonthlyRecipeQuery,
  useGetPopularRecipeListQuery,
  useGetViewRecipeListQuery,
  useGetWeeklyRecipeQuery,
  useSearchRecipesQuery,
} from "../../../services/recipeSlice/recipeSlice";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../../store/store";
import { setSortType, setTab } from "../../../services/recipeFilterSlice";
import award from "../../../assets/trophy.png";

function RecipesPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { sortType, tab } = useSelector(
    (state: RootState) => state.recipeFilter
  );

  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const keyword = params.get("name");

  // 검색 리스트
  const { data: searchResults } = useSearchRecipesQuery(keyword!, {
    skip: !keyword,
  });

  // 전체/정렬별 리스트
  const { data: allRecipes, refetch } = useGetLatestRecipeListQuery();
  const { data: viewRecipes, refetch: refetchView } =
    useGetViewRecipeListQuery();
  const { data: popularRecipes, refetch: refetchLikes } =
    useGetPopularRecipeListQuery();

  // 주간/월간 랭킹
  const { data: weeklyRecipes, refetch: refetchWeekly } =
    useGetWeeklyRecipeQuery();
  const { data: monthlyRecipes, refetch: refetchMonthly } =
    useGetMonthlyRecipeQuery();

  // 표시할 리스트 선택
  let list: (GetRecipeType | GetRecipeRank)[] | undefined = [];
  if (keyword) list = searchResults;
  else if (tab === "all" && sortType === "latest") list = allRecipes;
  else if (tab === "all" && sortType === "views") list = viewRecipes;
  else if (tab === "all" && sortType === "likes") list = popularRecipes;
  else if (tab === "weekly") list = weeklyRecipes;
  else if (tab === "monthly") list = monthlyRecipes;
  else list = allRecipes;

  // 공통 매핑
  const mappedList = list?.map((data) => {
    if ("id" in data) {
      return {
        id: data.id,
        title: data.title,
        imageUrl: data.imageUrl,
      };
    } else {
      return {
        id: data.recipeId,
        title: data.title,
        imageUrl: data.imageUrl,
        rank: data.rank,
      };
    }
  });

  useEffect(() => {
    refetch();
    refetchView();
    refetchLikes();
    refetchWeekly();
    refetchMonthly();
  }, [refetch, refetchView, refetchLikes, refetchWeekly, refetchMonthly]);

  const isRankingTab = tab === "weekly" || tab === "monthly";

  return (
    <>
      {isRankingTab && !keyword ? (
        <div style={{ textAlign: "center" }}>
          <TitleWrapper>
            {/* 🌙 월간일 때만 트로피 표시 */}
            {tab === "monthly" && <img src={award} alt="trophy" />}
            <WelcomeText>
              {tab === "weekly" ? "주간 TOP10 🍽️" : "월간 TOP10 👑"}
            </WelcomeText>
          </TitleWrapper>

          <IntroText>
            {tab === "weekly"
              ? "이번 주에 사랑받은 레시피 10개를 확인해보세요!"
              : "이번 달 인기 폭발! TOP10 레시피를 확인하세요!"}
          </IntroText>
        </div>
      ) : (
        <>
          <WelcomeText>
            {keyword
              ? `"${keyword}" 검색 결과 🔍`
              : tab === "all"
              ? "레시피 모음✨"
              : ""}
          </WelcomeText>
          <IntroText>
            {keyword
              ? "검색어와 딱 맞는 레시피를 찾아봤어요!"
              : tab === "all"
              ? "사용자들이 공유한 다양한 레시피를 만나보세요!"
              : ""}
          </IntroText>
        </>
      )}

      {!keyword && (
        <>
          <TabBar>
            <TabButton
              active={tab === "all"}
              onClick={() => dispatch(setTab("all"))}
            >
              전체 레시피
            </TabButton>
            <TabButton
              active={tab === "weekly"}
              onClick={() => dispatch(setTab("weekly"))}
            >
              주간 인기 🔥
            </TabButton>
            <TabButton
              active={tab === "monthly"}
              onClick={() => dispatch(setTab("monthly"))}
            >
              월간 인기 🌙
            </TabButton>
          </TabBar>

          {tab === "all" && (
            <SortBar>
              <SortButton
                active={sortType === "latest"}
                onClick={() => dispatch(setSortType("latest"))}
              >
                최신순
              </SortButton>
              <SortButton
                active={sortType === "views"}
                onClick={() => dispatch(setSortType("views"))}
              >
                조회순
              </SortButton>
              <SortButton
                active={sortType === "likes"}
                onClick={() => dispatch(setSortType("likes"))}
              >
                인기순
              </SortButton>
            </SortBar>
          )}
        </>
      )}

      <RecipeGrid>
        {mappedList?.map((data) => (
          <RecipeCard
            key={data.id}
            id={data.id}
            title={data.title}
            img={data.imageUrl}
            rank={data.rank}
          />
        ))}
      </RecipeGrid>
    </>
  );
}

export default RecipesPage;
