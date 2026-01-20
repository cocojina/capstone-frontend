import { SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import { Navigate, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectUser } from "../../../services/userSlice/userTokenSlice";
import {
  RecipeFormType,
  RecipeType,
} from "../../../services/recipeSlice/types";
import { useCreateRecipeMutation } from "../../../services/recipeSlice/recipeSlice";
import { RootState } from "../../../store/store";

const useRecipeCreateLogic = () => {
  const aiResponse: any = useSelector(
    (state: RootState) => state.tempRecipe.tempRecipe ?? ""
  );
  console.log(aiResponse);
  const emptyParsed = {
    title: "",
    ingredients: [] as { name: string }[],
    instructions: [] as { step: string }[],
    tips: "",
  };

  function parseAIRecipe(str?: string) {
    if (!str || typeof str !== "string") return emptyParsed;

    const lines = str.split("\n").map((l) => l.trim());
    let title = "";
    const ingredients: { name: string }[] = [];
    const instructions: { step: string }[] = [];
    let tips = "";

    let section: "title" | "ingredients" | "instructions" | "tips" | null =
      null;

    for (const line of lines) {
      if (line.startsWith("레시피 이름:")) {
        section = "title";
        title = line.replace("레시피 이름:", "").trim();
      } else if (line.startsWith("재료:")) {
        section = "ingredients";
      } else if (line.startsWith("조리순서:")) {
        section = "instructions";
      } else if (line.startsWith("꿀팁:")) {
        section = "tips";
      } else if (line === "") {
        continue;
      } else {
        if (section === "ingredients") {
          // 앞에 '-' 제거 후 trim
          ingredients.push({ name: line.replace(/^-/, "").trim() });
        } else if (section === "instructions") {
          // 숫자 제거
          instructions.push({ step: line.replace(/^\d+\.\s*/, "") });
        } else if (section === "tips") {
          tips += (tips ? "\n" : "") + line;
        }
      }
    }

    return { title, ingredients, instructions, tips };
  }

  const parsedRecipe = parseAIRecipe(aiResponse?.text);
  console.log(parsedRecipe);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RecipeFormType>({
    defaultValues: parsedRecipe
      ? {
          data: {
            title: parsedRecipe.title,
            ingredients: parsedRecipe.ingredients.length
              ? parsedRecipe.ingredients
              : [{ name: "" }],
            instructions: parsedRecipe.instructions.length
              ? parsedRecipe.instructions
              : [{ step: "" }],
            tips: parsedRecipe.tips || "",
          },
          imageFile: undefined,
        }
      : {
          data: {
            ingredients: [{ name: "" }],
            instructions: [{ step: "" }],
          },
          imageFile: undefined,
        },
  });
  const [requestRecipe] = useCreateRecipeMutation();
  const { accessToken } = useSelector(selectUser);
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
  const navigate = useNavigate();

  /* 로그인 요청 Handler */
  const onCreateHandler: SubmitHandler<RecipeFormType> = async (
    data: RecipeFormType
  ) => {
    try {
      console.log(data);
      requestRecipe({ data, accessToken })
        .unwrap()
        .then((payload) => {
          alert("등록되었습니다");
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
    register,
    handleSubmit: handleSubmit(onCreateHandler),
    ingredientFields,
    appendIngredient,
    removeIngredient,
    stepFields,
    appendStep,
    removeStep,
    errors,
  };
};

export default useRecipeCreateLogic;
