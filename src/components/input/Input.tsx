import styled from "styled-components";
import { theme } from "../../styles/theme";
import { InputProps } from "./types";

const DefaultInput = styled.input.attrs<{
  maxLength?: number;
  padding?: number;
}>((props) => ({
  onChange: (e) => {
    const max = props.maxLength || 100; // default 값 설정
    if (e.target.value.length > max)
      e.target.value = e.target.value.slice(0, max);
  },
}))`
  ${theme.typography.body3}
  outline: none;
  width: 99rem;
  padding: ${(props) => props.padding || "2.4rem"};
  border-radius: 1rem;
`;

export default Input;
const BaseInput = styled(DefaultInput)<InputProps>`
  border: ${(props) =>
    props.error
      ? `0.1rem solid ${theme.colors.Error}`
      : `0.1rem solid ${theme.colors.Line}`};
  background: #fff;
  &::placeholder {
    color: ${theme.colors.subText2};
  }

  &:focus {
    border: ${(props) =>
      props.readOnly
        ? `0.1rem solid ${theme.colors.subText2};`
        : `0.1rem solid
      ${theme.colors.mainColor};`};
    box-shadow: ${(props) =>
      props.readOnly ? "none" : `0 0.4rem 0.4rem 0 rgba(74, 126, 220, 0.3)`};
  }
  &:read-only {
    border: 0.1rem solid ${theme.colors.subText2};
    background: ${theme.colors.subColor3};
  }
`;
const RecipeCreateInput = styled(BaseInput)`
  width: 100%;
`;

const ModalInput = styled(BaseInput)`
  width: 58.6rem;
`;
const LoginInput = styled(BaseInput)`
  width: 43.8rem;
`;
const MediumInput = styled(BaseInput)`
  width: 88.8rem;
`;
const FullInput = styled(BaseInput)`
  &:read-only,
  &:disabled {
    border: 0.1rem solid ${theme.colors.subText2};
    background: ${theme.colors.subColor3};
  }
`;

function Input() {
  return <DefaultInput />;
}

export {
  BaseInput,
  ModalInput,
  LoginInput,
  Input,
  FullInput,
  MediumInput,
  RecipeCreateInput,
};
