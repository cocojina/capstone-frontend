// import { ReactComponent as EyesIcon } from "../../assets/eyes.svg";
import useLoginLogic from "./hook";
import {
  BackImg,
  DivideBar,
  FindPwRouter,
  Intro,
  LoginBackground,
  LoginButton,
  LoginLogo,
  MailInput,
  PasswordInput,
  Service,
  VerifyRouter,
  WelcomeText,
} from "./styled";

function LoginPage() {
  const { register, handleSubmit } = useLoginLogic();
  // eslint-disable-next-line @typescript-eslint/no-var-requires, global-require
  // const eyeImg = require("../../assets/image 5.jpg");
  return (
    <>
      {/* <BackImg /> */}
      <form onSubmit={handleSubmit}>
        <LoginBackground>
          <LoginLogo />
          <Intro>
            {/* <EyesIcon /> */}
            {/* <img src={eyeImg} alt="si" /> */}
            <WelcomeText>&nbsp; 라따뚜이 웹에 오신걸 환영해요!</WelcomeText>
          </Intro>

          <MailInput
            {...register("email", {
              required: true,
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "올바른 이메일 형식을 입력해주세요",
              },
            })}
          />
          <PasswordInput
            {...register("password", {
              required: true,
            })}
          />
          <LoginButton>로그인 하기</LoginButton>

          <Service>
            <VerifyRouter to="/signup">서비스 회원가입</VerifyRouter>
            {/* <DivideBar>&nbsp;|&nbsp;</DivideBar> */}
            {/* <FindPwRouter to="/resetPw">비밀번호 찾기</FindPwRouter> */}
          </Service>
        </LoginBackground>
      </form>
    </>
  );
}

export default LoginPage;
