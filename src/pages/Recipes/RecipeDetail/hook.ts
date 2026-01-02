import { useSelector } from "react-redux";
import {
  useDeleteRecipeMutation,
  useGetRecipeQuery,
} from "../../../services/recipeSlice/recipeSlice";
import { useNavigate } from "react-router-dom";
import { selectUser } from "../../../services/userSlice/userTokenSlice";
import { useGetUserInfoQuery } from "../../../services/userSlice/userSlice";
import { useGetCommentsQuery } from "../../../services/commentSlice/commentSlice";

export const useRecipeDetailLogic = (id: number) => {
  const navigate = useNavigate();
  const { accessToken } = useSelector(selectUser);

  const { data } = useGetRecipeQuery(id, {
    refetchOnMountOrArgChange: false,
  });
  const { data: comment, refetch } = useGetCommentsQuery(
    { recipeId: id },
    {
      refetchOnMountOrArgChange: false,
    }
  );

  const { data: info } = useGetUserInfoQuery(accessToken, {
    refetchOnMountOrArgChange: false,
  });

  const isAuthor = data?.author === info?.email;

  // 삭제 mutation 훅
  const [deleteRecipe] = useDeleteRecipeMutation();

  const handleDelete = async () => {
    if (id === undefined) return; // id 없으면 바로 종료
    if (!confirm("삭제하시겠습니까?")) return; // 취소 시 종료

    try {
      await deleteRecipe({ id, accessToken }).unwrap();
      navigate("/recipes");
    } catch (err) {
      console.error("삭제 실패", err);
    }
  };

  return { data, comment, handleDelete, isAuthor, refetch };
};
