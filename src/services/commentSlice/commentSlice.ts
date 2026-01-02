import apiSlice from "../apiSlice";
import { CommentRequestType, CommentType } from "./types";

export const commentSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // login: builder.mutation<AccessTokenType, LoginType>({
    // 1️⃣ 댓글 작성
    createComment: builder.mutation<
      CommentType, // 백엔드에서 반환하는 DTO 타입
      {
        recipeId: number;
        data: CommentRequestType;
        accessToken: string | undefined;
      }
    >({
      query: ({ recipeId, data, accessToken }) => ({
        url: `/recipes/${recipeId}/comments`,
        method: "POST",
        headers: { "X-Auth-Token": accessToken },
        body: data,
      }),
    }),
    // 2️⃣ 댓글 조회 (리스트)
    getComments: builder.query<
      CommentType[], // DTO 리스트
      { recipeId: number }
    >({
      query: ({ recipeId }) => `/recipes/${recipeId}/comments`,
    }),
    // 3️⃣ 댓글 수정
    updateComment: builder.mutation<
      CommentType,
      {
        recipeId: number;
        commentId: number | undefined;
        data: CommentRequestType;
        accessToken: string | undefined;
      }
    >({
      query: ({ recipeId, commentId, data, accessToken }) => ({
        url: `/recipes/${recipeId}/comments/${commentId}`,
        method: "PUT",
        headers: { "X-Auth-Token": accessToken },
        body: data,
      }),
    }),
    // 4️⃣ 댓글 삭제
    deleteComment: builder.mutation<
      void,
      { recipeId: number; commentId: number; accessToken: string | undefined }
    >({
      query: ({ recipeId, commentId, accessToken }) => ({
        url: `/recipes/${recipeId}/comments/${commentId}`,
        method: "DELETE",
        headers: { "X-Auth-Token": accessToken },
      }),
    }),
  }),
});

export const {
  useCreateCommentMutation,
  useGetCommentsQuery,
  useUpdateCommentMutation,
  useDeleteCommentMutation,
} = commentSlice;

export default commentSlice;
