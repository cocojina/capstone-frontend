import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Root from "../pages/Root";
import LoginPage from "../pages/Login/LoginPage";
import SignUpPage from "../pages/SignUp/SignUpPage";
import Layout from "../components/layout/Layout";
import RecipeDetailPage from "../pages/Recipes/RecipeDetail/RecipeDetailPage";
import RecipesPage from "../pages/Recipes/Recipes/RecipesPage";
import RecipeCreatePage from "../pages/Recipes/RecipeCreate/RecipeCreatePage";
import MyPage from "../pages/MyPage/MyPage";
import RecipeUpdatePage from "../pages/Recipes/RecipeUpdate/RecipeUpdatePage";
import ChatUI from "../pages/Ai/ChatUI";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "recipe/:id",
        element: (
          <Layout>
            <RecipeDetailPage />
          </Layout>
        ),
      },
      {
        path: "recipe/update/:id",
        element: (
          <Layout>
            <RecipeUpdatePage />
          </Layout>
        ),
      },
      {
        path: "recipes/new",
        element: (
          <Layout>
            <RecipeCreatePage />
          </Layout>
        ),
      },
      // {
      //   path: "apply/:rid",
      //   element: <ApplyPage />,
      // },
      {
        path: "recipes",
        element: (
          <Layout>
            <RecipesPage />
          </Layout>
        ),
      },
      // {
      //   path: "resetPw",
      //   element: <ResetPwPage />,
      // },
      {
        path: "mypage/:page",
        element: <MyPage />,
      },
      {
        path: "aiRecipe",
        element: <ChatUI />,
      },
    ],
  },
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        // path: "signup/:emailParam",
        path: "signup",
        element: <SignUpPage />,
      },
    ],
  },
  // {
  //   path: "/admin",
  //   element: <Admin />,
  //   children: [
  //     {
  //       path: "jobs/register",
  //       element: <JobRegisterPage />,
  //     },
  //     {
  //       path: "jobs/:filterId",
  //       element: <NoticeListPage />,
  //     },
  //     {
  //       path: "result/:filterId",
  //       element: <ResultManangementPage />,
  //     },
  //     {
  //       path: "management/:rid/:jid/:pid/:filterId",
  //       element: <ResultManagemnetUserPage />,
  //     },
  //   ],
  // },
]);

export default router;
