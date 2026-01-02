import apiSlice from "../apiSlice";
import {
  SignUpType,
  VerifyEmailType,
  LoginType,
  SendEmailType,
  UserType,
  AccessTokenType,
  ChangePwType,
  UserBadgeType,
  ChatResopnseType,
} from "./types";

export const userSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // login: builder.mutation<AccessTokenType, LoginType>({
    login: builder.mutation({
      query: (data: LoginType) => ({
        url: "/api/users/signin",
        method: "POST",
        body: data,
      }),
    }),
    signUp: builder.mutation({
      query: (data: SignUpType) => ({
        url: "/api/users/signup",
        method: "POST",
        body: data,
      }),
    }),
    getUserInfo: builder.query<UserType, string | undefined>({
      query: (accessToken) => ({
        url: "/api/users/info",
        method: "GET",
        headers: {
          "X-AUTH-TOKEN": accessToken,
        },
      }),
    }),
    sendEmail: builder.mutation({
      query: (data: SendEmailType) => ({
        url: "/user-service/api/v1/mail",
        method: "POST",
        body: data,
      }),
    }),
    verifyEmail: builder.mutation({
      query: (data: VerifyEmailType) => ({
        url: "/user-service/api/v1/mail/verify",
        method: "POST",
        body: data,
      }),
    }),
    getUser: builder.query<UserType, string | undefined>({
      query: (accessToken) => {
        return {
          url: "/user-service/api/v1/member",
          headers: {
            authorization: `Bearer ${accessToken}`,
          },
        };
      },
    }),
    putUser: builder.mutation<
      undefined,
      { data: UserType; accessToken: string | undefined }
    >({
      query: (data) => {
        return {
          url: "/user-service/api/v1/member",
          headers: {
            authorization: `Bearer ${data.accessToken}`,
          },
          method: "PUT",
          body: data.data,
        };
      },
    }),
    deleteUser: builder.mutation<
      undefined,
      { password: string; accessToken: string | undefined }
    >({
      query: (data) => {
        return {
          url: "/user-service/api/v1/member",
          headers: {
            authorization: `Bearer ${data.accessToken}`,
          },
          method: "DELETE",
          body: { password: data.password },
        };
      },
    }),
    putPw: builder.mutation<
      undefined,
      { data: ChangePwType; accessToken: string | undefined }
    >({
      query: (data) => {
        return {
          url: "/user-service/api/v1/member/password",
          headers: {
            authorization: `Bearer ${data.accessToken}`,
          },
          method: "PUT",
          body: data.data,
        };
      },
    }),
    getBadge: builder.query<UserBadgeType[], string | undefined>({
      query: (accessToken) => {
        return {
          url: "/api/users/badges",
          headers: {
            "X-AUTH-TOKEN": accessToken,
          },
        };
      },
    }),
    // ✅ 여기가 수정된 부분!
    getChatResponse: builder.query<ChatResopnseType, string>({
      query: (prompt) => ({
        url: `/bot/stream?prompt=${encodeURIComponent(prompt)}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useSignUpMutation,
  useSendEmailMutation,
  useVerifyEmailMutation,
  useGetUserInfoQuery,
  usePutUserMutation,
  usePutPwMutation,
  useDeleteUserMutation,
  useGetBadgeQuery,
  useLazyGetChatResponseQuery,
} = userSlice;

export default userSlice;
