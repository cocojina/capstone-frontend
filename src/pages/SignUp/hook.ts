import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { SignUpType } from "../../services/userSlice/types";
import { useSignUpMutation } from "../../services/userSlice/userSlice";

const useSignUpLogic = () => {
  // const { emailParam } = useParams(); // email data 받아옴
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<SignUpType>({
    mode: "onChange",
  });
  const [requestSignUp] = useSignUpMutation();

  /* 회원가입 요청 Handler */
  const onSignUpHandler: SubmitHandler<SignUpType> = async (data) => {
    console.log(data);
    try {
      const signUpData: SignUpType = {
        ...data,
      };
      requestSignUp(signUpData)
        .unwrap()
        .then((payload) => {
          console.log(payload);
          /* 백엔드 오류 관련해서 수정해야 할 부분있는데 임시로 작동하게 해놓음 */
          if (payload.code == 1) {
            alert(payload.msg);
            navigate("/");
          } else if (payload.code == 0) {
            alert(payload.msg);
          }
        })
        .catch((error) => {
          console.log(error);
          if (error.status === 500) {
            alert("가입된 계정이 있습니다");
            // } else if (error.status === 400) {
            //   alert(error.data.error.message);
          } else {
            alert("서버에 문제가 있습니다. 홈으로 돌아가주세요");
          }
        }); // 회원가입 요청
    } catch (error) {
      alert("회원가입 실패");
    }
  };

  return {
    register,
    handleSubmit: handleSubmit(onSignUpHandler),
    errors,
    isValid,
  };
};
export default useSignUpLogic;
