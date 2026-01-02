import { useSelector } from "react-redux";
import { selectUser } from "../../services/userSlice/userTokenSlice";
import {
  useGetLikeRecipeQuery,
  useToggleLikeRecipeMutation,
} from "../../services/recipeSlice/recipeSlice";

const useLikeLogic = (recipeId: number) => {
  const { accessToken } = useSelector(selectUser);
  const { data, refetch: likeRefetch } = useGetLikeRecipeQuery({
    id: recipeId,
    accessToken,
  });
  const [toggleLike] = useToggleLikeRecipeMutation();

  const handleToggleLike = async () => {
    if (!accessToken) {
      alert("로그인 후 이용 가능합니다.");
      return;
    }

    try {
      await toggleLike({
        id: recipeId,
        accessToken,
      }).unwrap();
      await likeRefetch();
    } catch (error) {
      console.error("좋아요 처리 중 오류:", error);
      alert("좋아요 처리 중 오류가 발생했습니다.");
    }
  };

  return {
    data,
    handleToggleLike,
  };
};

export default useLikeLogic;
