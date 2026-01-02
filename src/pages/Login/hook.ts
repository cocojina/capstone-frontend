import { SubmitHandler, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { LoginType } from "../../services/userSlice/types";
import { useLoginMutation } from "../../services/userSlice/userSlice";
import { setUser } from "../../services/userSlice/userTokenSlice";
import { getCookie, setCookie } from "../../services/cookie";

const useLoginLogic = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginType>();
  const navigate = useNavigate();
  const [requestLogin] = useLoginMutation();
  const dispatch = useDispatch();

  /* 로그인 요청 Handler */
  const onLoginHandler: SubmitHandler<LoginType> = async (loginData) => {
    try {
      requestLogin(loginData)
        .unwrap()
        .then((payload) => {
          console.log(payload);
          const { accessToken } = payload;
          dispatch(setUser({ accessToken }));
          setCookie("accessToken", accessToken, {
            path: "/",
            maxAge: 60 * 60 * 24, //1일
          });
          console.log("cooke : " + getCookie("accessToken"));
          if (payload.code == 1) {
            alert(payload.msg);
            navigate("/recipes");
          } else if (payload.code == 0) {
            alert(payload.msg);
          }
        })
        .catch((error) => {
          if (error && error.status === 401) {
            // 계정 or 비밀번호 오류시
            alert(error.data.errorMessage);
          }
        });
    } catch (error) {
      console.log(error);
    }
  };

  return {
    register,
    handleSubmit: handleSubmit(onLoginHandler),
    errors,
  };
};

export default useLoginLogic;
