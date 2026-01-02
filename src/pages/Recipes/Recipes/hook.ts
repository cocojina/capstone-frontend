import React, { useEffect } from "react";
import { useGetRecipeListQuery } from "../../../services/recipeSlice/recipeSlice";

export const useRecipeListLogic = () => {
  const { data, refetch } = useGetRecipeListQuery();

  useEffect(() => {
    refetch(); // 페이지 진입 시 강제로 최신화
  }, [location.pathname]);

  return { data };
};
