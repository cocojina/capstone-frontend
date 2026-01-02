import { styled, css } from "styled-components";
import ButtonProps from "./types";
import { theme } from "../../styles/theme";

const DefaultButton = styled.button<ButtonProps>`
  /* Layout */
  display: flex;
  width: 200px;
  height: 56px;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;

  /* Style */
  cursor: pointer;
  border: none;
  border-radius: 5px;

  /* Font */
  color: #fff;
  font-family: Pretendard;
  font-style: normal;
  font-weight: 600;
  line-height: normal;

  ${(props) => {
    switch (props.size || "l") {
      case "l":
        return css`
          width: 200px;
          height: 56px;
          font-size: 20px;
          letter-spacing: -0.6px;
        `;
      case "m":
        return css`
          width: 112px;
          height: 40px;
          font-size: 14px;
          letter-spacing: -0.42px;
        `;
      case "s":
        return css`
          width: 85px;
          height: 35px;
          font-size: 12px;
          letter-spacing: -0.36px;
        `;
      default:
        return css``;
    }
  }}
`;

const PrimaryButton = styled(DefaultButton)`
  background: ${theme.colors.mainColor};
`;

const SecondButton = styled(DefaultButton)`
  background: ${theme.colors.subColor1};
  color: #000;
`;

const ThirdButton = styled(DefaultButton)`
  border: 2px solid #4a7edc;
  background: #fff;
  color: #000;
`;

const NonClickButton = styled(DefaultButton)`
  background: #e0e0e0;
  color: #989898;
  cursor: default;
`;

function Button({ size = "l", children }: ButtonProps) {
  return <PrimaryButton size={size}>{children}</PrimaryButton>;
}

export { PrimaryButton, SecondButton, ThirdButton, NonClickButton, Button };
