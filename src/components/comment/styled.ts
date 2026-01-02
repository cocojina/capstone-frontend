import styled from "styled-components";
import { Body1, Body2, Body3, Body3Semi, Small } from "../text/Text";
import { theme } from "../../styles/theme";
import { BaseInput } from "../input/Input";
import { PrimaryButton, SecondButton } from "../button/Button";

//댓글 전체 컨테이너
export const CommentWrapper = styled.div`
  width: 100%;
  max-width: 800px;
  margin: 3rem auto;
  padding: 1rem;
`;

// 댓글 입력
export const CommmentInput = styled(BaseInput)`
  padding: 1rem;
  width: 100%;
`;

// 댓글 입력 버튼
export const SubmitButton = styled(PrimaryButton).attrs({
  size: "s",
})`
  ${theme.typography.small}
  border-radius: 0.5rem;
  width: 10%;
`;

export const CancleButton = styled(SecondButton).attrs({
  size: "s",
})`
  ${theme.typography.small}
  border-radius: 0.5rem;
  width: 10%;
`;

// 대댓글 입력, 버튼 wrap
export const InputWrap = styled.div`
  width: 100%;
  display: flex;
  margin-left: 2rem;
  margin-top: 0.5rem;
  gap: 1rem;
`;

//댓글 한 줄 (작성자 + 내용 + 버튼)
export const CommentLine = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f0f0f0;
`;

// 작성자 + 내용 그룹
export const CommentContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
`;

export const CommentContentWrap = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-direction: row;
  align-items: baseline;
`;

export const Author = styled(Body3Semi)``;
export const CreatedAt = styled(Small)`
  opacity: 0.8;
  color: gray;
`;
export const Content = styled(Body2)``;

// 버튼 그룹 (답글 / 수정 / 삭제 등)
export const RightCommentGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.5rem;
`;

export const CommentButton = styled(Small)`
  cursor: pointer;
`;

export const DivideDiv = styled.div`
  width: 1px;
  height: 2rem;
  margin: 0 0.3rem;
  border-left: 1px solid ${theme.colors.subText2};
`;

// 대댓글(들) 들여쓰기
export const ReplyWrapper = styled.div`
  margin-left: 2rem;
  margin-top: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;
