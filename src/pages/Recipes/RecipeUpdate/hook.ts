import { SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectUser } from "../../../services/userSlice/userTokenSlice";
import {
  RecipeFormType,
  RecipeType,
} from "../../../services/recipeSlice/types";
import {
  useGetRecipeQuery,
  useUpdateRecipeMutation,
} from "../../../services/recipeSlice/recipeSlice";
import { useEffect } from "react";

const useRecipeUpdateLogic = (id: number) => {
  const [updateRecipe] = useUpdateRecipeMutation();
  const { currentData, refetch } = useGetRecipeQuery(id, {
    refetchOnMountOrArgChange: false,
  });
  const { accessToken } = useSelector(selectUser);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<RecipeFormType>({
    defaultValues: {
      data: {
        ingredients: [{ name: "" }],
        instructions: [{ step: "" }],
      },
      imageFile: undefined,
    },
  });

  const {
    fields: ingredientFields,
    append: appendIngredient,
    remove: removeIngredient,
  } = useFieldArray({
    name: "data.ingredients",
    control,
    rules: { minLength: 1, maxLength: 10 },
  });

  const {
    fields: stepFields,
    append: appendStep,
    remove: removeStep,
  } = useFieldArray({
    name: "data.instructions",
    control,
    rules: { minLength: 1, maxLength: 10 },
  });

  useEffect(() => {
    if (currentData) {
      reset({
        data: {
          title: currentData.title,
          ingredients: currentData.ingredients,
          instructions: currentData.instructions,
          tips: currentData.tips,
        },
        imageUrl: currentData.imageUrl,
        // imageFile은 서버 데이터에 없으니 제외
      });
    }
  }, [currentData, reset]);

  const navigate = useNavigate();

  /* 로그인 요청 Handler */
  const onLoginHandler: SubmitHandler<RecipeFormType> = async (
    data: RecipeFormType
  ) => {
    try {
      console.log(data);
      updateRecipe({ id, data, accessToken })
        .unwrap()
        .then((payload) => {
          alert("수정되었습니다");
          refetch();
          navigate("/recipes");
          // if (payload.code == 1) {
          //   alert(payload.msg);
          //   navigate("/");
          // } else if (payload.code == 0) {
          //   alert(payload.msg);
          // }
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
    currentData,
    register,
    handleSubmit: handleSubmit(onLoginHandler),
    ingredientFields,
    appendIngredient,
    removeIngredient,
    stepFields,
    appendStep,
    removeStep,
    errors,
  };
};

export default useRecipeUpdateLogic;
