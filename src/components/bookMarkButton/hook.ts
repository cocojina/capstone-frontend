import { useSelector } from "react-redux";
import { selectUser } from "../../services/userSlice/userTokenSlice";
import {
  useAddBookMarkMutation,
  useCheckBookmarkQuery,
  useRemoveBookMarkMutation,
} from "../../services/bookMarkSlice/bookMarkSlice";

const useBookMarkLogic = (recipeId: number) => {
  const { accessToken } = useSelector(selectUser);
  const [addBookMark] = useAddBookMarkMutation();
  const [removeBookMark] = useRemoveBookMarkMutation();

  const {
    data: checkBookmark,
    refetch,
    isLoading,
  } = useCheckBookmarkQuery(
    { recipeId, accessToken },
    { skip: !accessToken } // 로그인 안 되어있으면 요청 안 보냄
  );

  // 북마크 토글
  const toggleBookmark = async () => {
    if (!accessToken) {
      alert("로그인 후 이용 가능합니다.");
      return;
    }

    try {
      // ✅ checkBookmark === true → 이미 북마크 되어있음 → remove 호출
      if (checkBookmark) {
        await removeBookMark({ recipeId, accessToken }).unwrap();
      } else {
        await addBookMark({ recipeId, accessToken }).unwrap();
      }

      // 성공 후 다시 데이터 새로고침
      await refetch();
    } catch (error) {
      console.error("북마크 처리 중 오류:", error);
      alert("북마크 처리 중 오류가 발생했습니다.");
    }
  };

  return { checkBookmark, toggleBookmark, isLoading };
};

export default useBookMarkLogic;
