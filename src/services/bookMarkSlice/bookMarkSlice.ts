import apiSlice from "../apiSlice";
import { GetRecipeType } from "../recipeSlice/types";
import { BookMarkRequestType } from "./types";

export const bookMarkSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // ✅ 북마크 추가
    addBookMark: builder.mutation<{ bookmarked: boolean }, BookMarkRequestType>(
      {
        query: ({ recipeId, accessToken }) => ({
          url: `/bookmarks/${recipeId}`,
          method: "POST",
          headers: { "X-Auth-Token": accessToken },
        }),
        // ✅ 낙관적 업데이트 적용
        async onQueryStarted(
          { recipeId, accessToken },
          { dispatch, queryFulfilled }
        ) {
          // 현재 북마크 상태 쿼리 캐시를 찾아서 미리 변경
          const patchResult = dispatch(
            bookMarkSlice.util.updateQueryData(
              "checkBookmark",
              { recipeId, accessToken },
              (draft) => {
                return !draft; // 기존 boolean 반전
              }
            )
          );

          try {
            await queryFulfilled;
          } catch {
            // 실패 시 롤백
            patchResult.undo();
          }
        },
      }
    ),

    // ✅ 북마크 삭제
    removeBookMark: builder.mutation<
      { bookmarked: boolean },
      BookMarkRequestType
    >({
      query: ({ recipeId, accessToken }) => ({
        url: `/bookmarks/${recipeId}`,
        method: "DELETE",
        headers: { "X-Auth-Token": accessToken },
      }),
      async onQueryStarted(
        { recipeId, accessToken },
        { dispatch, queryFulfilled }
      ) {
        const patchResult = dispatch(
          bookMarkSlice.util.updateQueryData(
            "checkBookmark",
            { recipeId, accessToken },
            (draft) => {
              return !draft;
            }
          )
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),

    // ✅ 북마크 상태 확인
    checkBookmark: builder.query<boolean, BookMarkRequestType>({
      query: ({ recipeId, accessToken }) => ({
        url: `/bookmarks/check/${recipeId}`,
        method: "GET",
        headers: { "X-Auth-Token": accessToken },
      }),
    }),

    // ✅ 내가 북마크한 레시피 목록
    getBookMarks: builder.query<GetRecipeType[], string | undefined>({
      query: (accessToken) => ({
        url: "/bookmarks/my",
        method: "GET",
        headers: { "X-Auth-Token": accessToken },
      }),
    }),
  }),
});

export const {
  useAddBookMarkMutation,
  useGetBookMarksQuery,
  useCheckBookmarkQuery,
  useRemoveBookMarkMutation,
} = bookMarkSlice;

export default bookMarkSlice;
