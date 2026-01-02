import apiSlice from "../apiSlice";
import {
  GetRecipeRank,
  GetRecipeType,
  RecipeFormType,
  RecipeType,
} from "./types";

export const recipeSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // login: builder.mutation<AccessTokenType, LoginType>({
    createRecipe: builder.mutation<
      undefined,
      { data: RecipeFormType; accessToken: string | undefined }
    >({
      query: ({ data, accessToken }) => {
        const formData = new FormData();
        formData.append(
          "dto",
          new Blob([JSON.stringify(data.data)], {
            type: "application/json",
          })
        );
        // 이미지가 있으면 추가
        if (data.imageFile && data.imageFile.length > 0) {
          formData.append("image", data.imageFile[0]);
        }

        return {
          url: "/recipes/new",
          headers: {
            "X-AUTH-TOKEN": accessToken,
          },
          method: "POST",
          body: formData,
        };
      },
    }),
    getRecipeList: builder.query<GetRecipeType[], void>({
      query: () => {
        return {
          url: "/recipes",
          method: "GET",
        };
      },
    }),
    getLatestRecipeList: builder.query<GetRecipeType[], void>({
      query: () => {
        return {
          url: `/recipes/latest`,
          method: "GET",
        };
      },
    }),
    getPopularRecipeList: builder.query<GetRecipeType[], void>({
      query: () => {
        return {
          url: `/recipes/popular`,
          method: "GET",
        };
      },
    }),
    getViewRecipeList: builder.query<GetRecipeType[], void>({
      query: () => {
        return {
          url: `/recipes/viewCount`,
          method: "GET",
        };
      },
    }),
    increaseViewCount: builder.mutation<void, number>({
      query: (id) => {
        return {
          url: `/recipes/${id}/view`,
          method: "POST",
        };
      },
      invalidatesTags: (result, error, arg) => [{ type: "Recipe", id: arg }],
    }),
    getRecipe: builder.query<GetRecipeType, number>({
      query: (id) => {
        return {
          url: `/recipes/${id}`,
          method: "GET",
        };
      },
    }),
    deleteRecipe: builder.mutation<
      undefined,
      { id: number; accessToken: string | undefined }
    >({
      query: (data) => {
        return {
          url: `/recipes/${data.id}`,
          headers: {
            "X-AUTH-TOKEN": data.accessToken,
          },
          method: "DELETE",
        };
      },
    }),
    updateRecipe: builder.mutation<
      undefined,
      { id: number; data: RecipeFormType; accessToken: string | undefined }
    >({
      query: ({ id, data, accessToken }) => {
        console.log(data.data, data.imageFile);
        const formData = new FormData();
        formData.append(
          "dto",
          new Blob([JSON.stringify(data.data)], {
            type: "application/json",
          })
        );
        // 이미지가 있으면 추가
        if (data.imageFile && data.imageFile.length > 0) {
          formData.append("image", data.imageFile[0]);
        }

        return {
          url: `/recipes/${id}`,
          method: "PUT",
          headers: {
            "X-AUTH-TOKEN": accessToken ?? "",
          },
          body: formData,
        };
      },
    }),
    searchRecipes: builder.query<GetRecipeType[], string>({
      query: (name) => {
        return {
          url: `/recipes/search?name=${encodeURIComponent(name)}`,
          method: "GET",
        };
      },
    }),
    toggleLikeRecipe: builder.mutation<
      { toggleNum: number },
      { id: number; accessToken: string | undefined }
    >({
      query: ({ id, accessToken }) => ({
        url: `/recipes/${id}/like`,
        method: "POST",
        headers: { "X-AUTH-TOKEN": accessToken },
      }),
      async onQueryStarted({ id, accessToken }, { dispatch, queryFulfilled }) {
        // 현재 getLikeRecipe 캐시 데이터를 찾아서 미리 업데이트
        const patchResult = dispatch(
          recipeSlice.util.updateQueryData(
            "getLikeRecipe",
            { id, accessToken },
            (draft) => {
              if (!draft) return;
              // 좋아요 토글: likedByUser 반전, likeCount 증가/감소
              draft.likedByUser = !draft.likedByUser;
              draft.likeCount += draft.likedByUser ? 1 : -1;
            }
          )
        );

        try {
          await queryFulfilled; // 서버 요청 정상 처리
        } catch {
          patchResult.undo(); // 실패 시 롤백
        }
      },
    }),
    getLikeRecipe: builder.query<
      { likeCount: number; likedByUser: boolean },
      { id: number; accessToken: string | undefined }
    >({
      query: ({ id, accessToken }) => ({
        url: `/recipes/${id}/like`,
        method: "GET",
        headers: {
          "X-Auth-Token": accessToken,
        },
      }),
    }),
    getWeeklyRecipe: builder.query<GetRecipeRank[], void>({
      query: () => ({
        url: "/recipes/weekly",
        method: "GET",
      }),
    }),
    getMonthlyRecipe: builder.query<GetRecipeRank[], void>({
      query: () => ({
        url: "/recipes/monthly",
        method: "GET",
      }),
    }),
  }),
});

export const {
  useCreateRecipeMutation,
  useGetRecipeListQuery,
  useGetLatestRecipeListQuery,
  useGetPopularRecipeListQuery,
  useGetViewRecipeListQuery,
  useIncreaseViewCountMutation,
  useGetRecipeQuery,
  useDeleteRecipeMutation,
  useUpdateRecipeMutation,
  useSearchRecipesQuery,
  useToggleLikeRecipeMutation,
  useGetLikeRecipeQuery,
  useGetWeeklyRecipeQuery,
  useGetMonthlyRecipeQuery,
} = recipeSlice;

export default recipeSlice;
