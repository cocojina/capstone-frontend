import {
  FetchArgs,
  FetchBaseQueryError,
  createApi,
  fetchBaseQuery,
  BaseQueryFn,
} from "@reduxjs/toolkit/query/react";
// eslint-disable-next-line import/no-cycle
// import { logout, setUser } from "./userSlice/userTokenSlice";

const baseQuery = fetchBaseQuery({
  credentials: "include",
});

// 사용자 지정 기본 쿼리
export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // let result = await baseQuery(args, api, extraOptions);
  const result = await baseQuery(args, api, extraOptions);
  // if (result.error && result.error.status === 401) {
  //   // try to get a new token
  //   try {
  //     const refreshResult: Response = await fetch(
  //       "/user-service/api/v1/member/renew-access-token",
  //       { method: "POST" },
  //     );
  //     if (refreshResult.status === 401) {
  //       window.alert("로그인 해주세요");
  //       window.location.href = `http://localhost:3000/login`;
  //       return result;
  //     }
  //     const data = await refreshResult.json();
  //     if (data) {
  //       // store the new token
  //       api.dispatch(setUser(data));
  //       // retry the initial query
  //       result = await baseQuery(args, api, extraOptions);
  //     } else {
  //       api.dispatch(logout());
  //     }
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }
  return result;
};
const apiSlice = createApi({
  reducerPath: "receipeWeb",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Recipe"],
  endpoints: () => ({}),
  // tagTypes: ["Jobs", "Apply"],
});

export default apiSlice;
