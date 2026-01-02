import styled from "styled-components";
import { LoginInput } from "../../components/input/Input";
import Logo from "../../components/logo/Logo";
import { NonClickButton, PrimaryButton } from "../../components/button/Button";
import { Body1Semi } from "../../components/text/Text";
import { theme } from "../../styles/theme";
import logoImg from "../../assets/Logo_white_color.png";

/* background css */
const BackImg = styled.div`
  position: fixed;
  width: 100%;
  height: 100%;
  z-index: -1;
`;
const LoginBackground = styled.div`
  margin: auto;
  /* margin-top: 10rem; */
  margin-bottom: 10rem;
  width: 69rem;
  height: 96.4rem;
  border-radius: 4.6rem;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;
const LeftAlignDiv = styled.div`
  display: flex;
  flex-direction: column;
`;

/* intro css */
const SignUpLogo = styled.div`
  width: 20rem;
  height: 30rem;
  background-image: url(${logoImg}); // 또는 .png
  background-size: contain; // 이미지 크기 조절
  background-repeat: no-repeat; // 반복 없애기
  background-position: center; // 중앙 정렬
  margin-bottom: -3rem;
`;
const Description = styled(Body1Semi)`
  color: ${theme.colors.subText1};
  line-height: 1.5;
  margin-bottom: 4rem;
`;

/* form common css */
const FormLabel = styled.label`
  ${theme.typography.body1}
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 2rem;
`;

/* Label css */
const MailLabel = styled(FormLabel)``;
const PwLabel = styled(FormLabel)``;
const NickNameLabel = styled(FormLabel)``;

/* input css */
/* mail input css */
const MailInput = styled(LoginInput).attrs({
  placeholder: "메일을 입력하세요",
})``;
const PwInput = styled(LoginInput).attrs({
  type: "password",
  placeholder: "비밀번호를 입력하세요",
  maxLength: 64,
})``;
const NickNameInput = styled(LoginInput).attrs({
  placeholder: "사용할 닉네임을 입력하세요",
  maxLength: 20,
})``;

/* button css */
const SignUpBtn = styled(PrimaryButton).attrs({ size: "l", type: "submit" })``;
const SignUpNonClickBtn = styled(NonClickButton).attrs({
  size: "l",
})``;

export {
  BackImg,
  LoginBackground,
  LeftAlignDiv,
  SignUpLogo,
  Description,
  MailLabel,
  PwLabel,
  NickNameLabel,
  MailInput,
  PwInput,
  NickNameInput,
  SignUpBtn,
  SignUpNonClickBtn,
};
