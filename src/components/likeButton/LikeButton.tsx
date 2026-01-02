import React from "react";
import { Count, LikeWrapper, StyledHeart } from "./style";
import useLikeLogic from "./hook";

interface LikeButtonProps {
  recipeId: number;
  showCount?: boolean; // 숫자 표시 여부, 기본 true
}

const LikeButton: React.FC<LikeButtonProps> = ({
  recipeId,
  showCount = true,
}) => {
  const { data, handleToggleLike } = useLikeLogic(recipeId);

  return (
    <LikeWrapper onClick={handleToggleLike}>
      <StyledHeart $liked={data?.likedByUser ?? false} />
      {showCount && <Count>{data?.likeCount ?? 0}</Count>}
    </LikeWrapper>
  );
};

export default LikeButton;
