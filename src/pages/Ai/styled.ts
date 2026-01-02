import styled from "styled-components";
import { BaseInput } from "../../components/input/Input";
import { theme } from "../../styles/theme";

type SenderType = "user" | "bot";

export interface MessageType {
  sender: SenderType;
  text: string;
}

// 메시지 행 - 수평 정렬
export const MessageRow = styled.div<{ sender: SenderType }>`
  display: flex;
  align-items: flex-start; /* flex-end → flex-start로 변경 */
  gap: 0.5rem;
  justify-content: ${({ sender }) =>
    sender === "user" ? "flex-end" : "flex-start"};
  width: 100%;
`;

// 프로필 이모지
export const EmojiProfile = styled.div<{ sender: SenderType }>`
  font-size: 2.2rem;
  line-height: 1;
  flex-shrink: 0; /* 크기 고정 */
  ${({ sender }) => sender === "user" && "display: none;"}
`;

// 메시지 버블
export const MessageBubble = styled.div<{
  sender: SenderType;
  db?: boolean;
  gpt?: boolean;
}>`
  padding: 0.8rem 1rem;
  border-radius: 1.25rem;
  ${theme.typography.body2}
  line-height: 1.4;
  word-break: break-word;
  width: fit-content; /* max-width 대신 fit-content */
  background-color: ${({ sender }) =>
    sender === "user" ? `${theme.colors.mainColor}` : "#f1efe9"};
  color: ${({ sender }) => (sender === "user" ? "#fff" : "#3b3b3b")};
  border-bottom-right-radius: ${({ sender }) =>
    sender === "user" ? "0" : "1.25rem"};
  border-bottom-left-radius: ${({ sender }) =>
    sender === "bot" ? "0" : "1.25rem"};
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
`;

export const ChatContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 75vh;
  overflow-y: hidden;
  padding-bottom: 5rem;
  padding: 0 27rem;
`;

export const MessageArea = styled.div`
  flex: 1;
  overflow-y: auto;
  -ms-overflow-style: none;
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem 0; /* 상하 여백 추가 */
`;

export const InputContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  bottom: 3rem;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 100rem;
  background: #fff;
  padding: 0 1rem; /* 좌우 여백 추가 */
`;

export const ChatInput = styled(BaseInput).attrs({
  placeholder: "재료를 입력하세요",
})`
  width: 90%;
  border-radius: 2rem;
  outline: none;
`;

export const SendButton = styled.button`
  margin-left: 0.5rem;
  background-color: ${theme.colors.mainColor};
  color: white;
  border: none;
  border-radius: 2rem;
  padding: 1rem 1rem;
  cursor: pointer;
  transition: 0.2s;
  flex-shrink: 0; /* 버튼 크기 고정 */

  &:hover {
    opacity: 0.9;
  }
`;

export const EditButton = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 2rem;
  padding: 0.2rem;
  opacity: 0.7;
  flex-shrink: 0; /* 버튼 크기 고정 */
  align-self: flex-start; /* 상단 정렬 */

  &:hover {
    opacity: 1;
  }
`;
