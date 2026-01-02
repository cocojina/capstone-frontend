import { ReactNode } from "react";

export default interface ButtonProps {
  /**
   * 버튼 사이즈를 선택합니다.
   * */
  size?: "l" | "m" | "s";
  /**
   * 버튼에 들어갈 텍스트입니다.
   */
  children?: ReactNode;
}
