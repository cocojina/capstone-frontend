import { StyledBookMark } from "./styled";
import useBookMarkLogic from "./hook";

interface BookmarkButtonProps {
  recipeId: number;
}

const BookmarkButton: React.FC<BookmarkButtonProps> = ({ recipeId }) => {
  const { checkBookmark, toggleBookmark, isLoading } =
    useBookMarkLogic(recipeId);

  if (isLoading) return null; // 로딩 중엔 표시 안 함

  return (
    <button
      onClick={toggleBookmark}
      style={{
        border: "none",
        background: "none",
        cursor: "pointer",
        padding: 0,
      }}
    >
      <StyledBookMark liked={checkBookmark} />
    </button>
  );
};

export default BookmarkButton;
