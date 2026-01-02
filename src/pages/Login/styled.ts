import styled from "styled-components";
import { Link } from "react-router-dom";
import { Body2, Body2Semi } from "../../components/text/Text";
import { LoginInput } from "../../components/input/Input";
import { PrimaryButton } from "../../components/button/Button";
import { theme } from "../../styles/theme";
import Logo from "../../components/logo/Logo";

// eslint-disable-next-line @typescript-eslint/no-var-requires
const logoImg = require("../../assets/Logo_white_color.png");

/* background css */
const BackImg = styled.div`
  position: fixed;
  width: 100%;
  height: 100%;
  z-index: -1;
`;
const LoginBackground = styled.div`
  margin: auto;
  margin-top: 10rem;
  margin-bottom: 10rem;
  width: 55rem;
  height: 69rem;
  border-radius: 4.6rem;
  background: rgba(255, 255, 255, 0.8);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px solid ${theme.colors.mainColor};
`;

/* intro css */
const LoginLogo = styled.div`
  width: 20rem;
  height: 30rem;
  background-image: url(${logoImg}); // 또는 .png
  background-size: contain; // 이미지 크기 조절
  background-repeat: no-repeat; // 반복 없애기
  background-position: center; // 중앙 정렬
`;
const FlexRow = styled.div`
  display: flex;
`;
const Intro = styled(FlexRow)`
  margin-top: -4rem;
  margin-bottom: 4.1rem;
`;
const WelcomeText = styled(Body2Semi)`
  line-height: 150%;
  color: ${theme.colors.subText1};
`;

/* form css */
const MailInput = styled(LoginInput).attrs({
  type: "email",
  placeholder: "메일을 입력하세요",
  maxLength: 100,
})`
  margin-bottom: 1.4rem;
`;
const PasswordInput = styled(LoginInput).attrs({
  type: "password",
  placeholder: "비밀번호를 입력하세요",
  maxLength: 20,
})`
  margin-bottom: 2rem;
`;
const LoginButton = styled(PrimaryButton).attrs({
  size: "l",
  type: "submit",
})`
  margin-bottom: 1.6rem;
`;

/* service css */
const Service = styled(FlexRow)``;
const ServiceRouter = styled(Link)`
  ${theme.typography.body2}
  color: #404040;
`;
const VerifyRouter = styled(ServiceRouter)``;
const FindPwRouter = styled(ServiceRouter)``;
const DivideBar = styled(Body2)`
  color: #404040;
`;

export {
  BackImg,
  LoginBackground,
  LoginLogo,
  Intro,
  WelcomeText,
  MailInput,
  PasswordInput,
  LoginButton,
  Service,
  VerifyRouter,
  FindPwRouter,
  DivideBar,
};
