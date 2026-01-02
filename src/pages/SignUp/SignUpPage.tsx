import useSignUpLogic from "./hook";
import {
  BackImg,
  LoginBackground,
  LeftAlignDiv,
  SignUpLogo,
  Description,
  PwLabel,
  NickNameLabel,
  PwInput,
  NickNameInput,
  SignUpBtn,
  SignUpNonClickBtn,
  MailLabel,
  MailInput,
} from "./styled";

function SignUpPage() {
  const { register, handleSubmit, errors, isValid } = useSignUpLogic();
  return (
    <>
      <BackImg />

      <form onSubmit={handleSubmit}>
        <LoginBackground>
          <LeftAlignDiv>
            <SignUpLogo />
            <Description>
              라따뚜이 웹에 오신걸 환영합니다! <br />
              창의적인 레시피를 공유하고 라따뚜이 뱃지를 받아보세요!
            </Description>

            <MailLabel>
              메일
              <MailInput
                {...register("email", {
                  required: true,
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "올바른 이메일 형식을 입력해주세요",
                  },
                })}
              />
              {errors.email?.type === "required" && (
                <div>이메일을 입력해주세요</div>
              )}
              {errors.email?.type === "pattern" && (
                <div>{errors.email.message}</div>
              )}
              {/* {isVerifySuccess ? ( // 이메일 인증 성공시 인증번호 발송 버튼 닫힘
                <VerifyNonClickBtn>인증하기</VerifyNonClickBtn>
              ) : (
                <VerifyBtn>인증하기</VerifyBtn>
              )} */}
            </MailLabel>

            <PwLabel>
              비밀번호
              <PwInput
                {...register("password", {
                  required: true,
                  pattern: {
                    value: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,64}$/, // 패턴 검증
                    message:
                      "비밀번호는 8 ~ 64자로 영문과 숫자를 조합해서 사용하세요.",
                  },
                })}
              />
              {errors.password?.type === "required" && (
                <div>비밀번호를 입력해주세요</div>
              )}
              {errors.password?.type === "pattern" && (
                <div>{errors.password.message}</div>
              )}
            </PwLabel>
            <NickNameLabel>
              닉네임
              <NickNameInput
                {...register("username", {
                  required: true,
                })}
              />
              {errors.username?.type === "required" && (
                <div>닉네임을 입력해주세요</div>
              )}
            </NickNameLabel>
            {/* <SignUpBtn>회원가입 하기</SignUpBtn> */}
            {!isValid ? ( // 모든 입력 필드의 유효성 검사가 통과되었으면 회원가입 버튼 열림
              <SignUpBtn>회원가입 하기</SignUpBtn>
            ) : (
              <SignUpNonClickBtn>회원가입 하기</SignUpNonClickBtn>
            )}
          </LeftAlignDiv>
        </LoginBackground>
      </form>
    </>
  );
}

export default SignUpPage;
