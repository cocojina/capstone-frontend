import React, { useState } from "react";
import {
  Author,
  CancleButton,
  CommentButton,
  CommentContent,
  CommentContentWrap,
  CommentLine,
  CommentWrapper,
  CommmentInput,
  Content,
  CreatedAt,
  DivideDiv,
  InputWrap,
  ReplyWrapper,
  RightCommentGroup,
  SubmitButton,
} from "./styled";
import useCommentLogic from "./hook";
import { CommentType } from "../../services/commentSlice/types";

interface CommentProps {
  comment: CommentType;
  onReply?: (parentId: number, content: string) => void;
  isParent?: boolean; // 최상위 댓글 여부
  refetch: () => Promise<any>;
  recipeId: number;
}

const CommentItem: React.FC<CommentProps> = ({
  comment,
  onReply,
  refetch,
  recipeId,
}) => {
  const [replyOpen, setReplyOpen] = useState(false);
  const [repliesVisible, setRepliesVisible] = useState(false); // 대댓글 표시 여부
  const [editOpen, setEditOpen] = useState(false); // ✅ 수정 모드 상태
  const {
    registerComment2,
    handleSubmit2,
    registerUpdate,
    handleSubmitUpdate,
    resetUpdate,
    isAuthor,
    onCommentDeleteHandler,
  } = useCommentLogic(
    recipeId,
    refetch,
    setReplyOpen,
    setEditOpen,
    setRepliesVisible,
    comment
  );
  /* 최상위 부모 댓글 여부 */
  const isParent = comment.parentId == null;
  return (
    <div>
      <CommentLine>
        <CommentContent>
          <CommentContentWrap>
            <Author>{comment.author}</Author>
            <CreatedAt>
              {new Date(comment.createdAt).toLocaleString()}
            </CreatedAt>
          </CommentContentWrap>
        </CommentContent>
        <RightCommentGroup>
          {isParent && comment.replies.length > 0 && (
            <>
              <CommentButton onClick={() => setRepliesVisible(!repliesVisible)}>
                {repliesVisible ? "댓글 숨기기" : "댓글 보기"}
              </CommentButton>

              <DivideDiv />
            </>
          )}
          {isParent && (
            <>
              <CommentButton onClick={() => setReplyOpen(!replyOpen)}>
                답글
              </CommentButton>
            </>
          )}
          {isParent && isAuthor && <DivideDiv />}
          {isAuthor && (
            <>
              <CommentButton
                onClick={() => {
                  setEditOpen(true), resetUpdate({ content: comment.content });
                }}
              >
                수정
              </CommentButton>
              <DivideDiv />
              <CommentButton onClick={() => onCommentDeleteHandler(comment.id)}>
                삭제
              </CommentButton>
            </>
          )}
        </RightCommentGroup>
      </CommentLine>

      {/* 수정 모드일 때 input으로 바꾸기 */}
      {editOpen ? (
        <form onSubmit={handleSubmitUpdate}>
          <InputWrap>
            <input
              type="hidden"
              {...registerUpdate("parentId")}
              value={comment.parentId ?? 0} // 부모 댓글 id
            />
            <CommmentInput {...registerUpdate("content")} />
            <SubmitButton>저장</SubmitButton>
            <CancleButton onClick={() => setEditOpen(false)}>취소</CancleButton>
          </InputWrap>
        </form>
      ) : (
        <Content>{comment.content}</Content>
      )}
      {/* 대댓글 입력 */}
      {replyOpen && onReply && (
        <form onSubmit={handleSubmit2}>
          <InputWrap>
            <input
              type="hidden"
              {...registerComment2("parentId")}
              value={comment.id} // 부모 댓글 id
            />
            <CommmentInput
              {...registerComment2("content")}
              placeholder="답글 작성..."
            />
            <SubmitButton>등록</SubmitButton>
          </InputWrap>
        </form>
      )}

      {/* 대댓글 리스트 */}
      {repliesVisible && comment.replies.length > 0 && (
        <ReplyWrapper>
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              onReply={onReply}
              refetch={refetch}
              recipeId={recipeId}
            />
          ))}
        </ReplyWrapper>
      )}
    </div>
  );
};

// ======================
// 댓글 리스트 + 새 댓글 입력
// ======================

interface CommentListProps {
  recipeId: number;
  comments: CommentType[] | undefined;
  onAddComment: (content: string) => void;
  onAddReply: (parentId: number, content: string) => void;
  refetch: () => Promise<any>;
}

export const CommentList: React.FC<CommentListProps> = ({
  recipeId,
  comments,
  onAddComment,
  onAddReply,
  refetch,
}) => {
  const { registerComment, handleSubmit } = useCommentLogic(recipeId, refetch);

  return (
    <CommentWrapper>
      {/* 새 댓글 입력 */}
      <form onSubmit={handleSubmit}>
        <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
          <CommmentInput
            {...registerComment("content")}
            placeholder="댓글 작성..."
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault(); // 엔터 기본 동작(폼 submit) 막기
              }
            }}
          />
          <SubmitButton type="submit">등록</SubmitButton>
        </div>
      </form>

      {/* 댓글 리스트 */}
      {comments &&
        comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            onReply={onAddReply}
            refetch={refetch}
            recipeId={recipeId}
          />
        ))}
    </CommentWrapper>
  );
};
