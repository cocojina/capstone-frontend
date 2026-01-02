import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { SubTitle } from "../../../components/title/Title";
import {
  AddButton,
  Button,
  Container,
  ImagePreview,
  Input,
  Label,
  RemoveButton,
  TextArea,
} from "./styled";
import useRecipeUpdateLogic from "./hook";

const RecipeUpdatePage = () => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const { id } = useParams();
  const idNum = Number(id);

  const {
    currentData,
    register,
    handleSubmit,
    errors,
    ingredientFields,
    appendIngredient,
    removeIngredient,
    stepFields,
    appendStep,
    removeStep,
  } = useRecipeUpdateLogic(idNum);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreviewUrl(URL.createObjectURL(file)); // 새 이미지 미리보기
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Container>
        <SubTitle>레시피 수정</SubTitle>

        <Label>제목</Label>
        <Input {...register("data.title")} />

        <Label>이미지 업로드</Label>
        <Input
          {...register("imageFile")}
          type="file"
          onChange={handleFileChange}
        />

        {previewUrl ? (
          <ImagePreview src={previewUrl} alt="미리보기 이미지" />
        ) : (
          <ImagePreview src={currentData?.imageUrl} width="100%" />
        )}

        <Label>재료</Label>
        {ingredientFields.map((field, index) => {
          return (
            <div key={field.id}>
              <Input
                placeholder={`재료 ${index + 1}`}
                {...register(`data.ingredients.${index}.name` as const, {
                  required: true,
                })}
              />
              {errors?.data?.ingredients?.[index]?.name ? "입력해주세요" : ""}
              <RemoveButton
                type="button"
                onClick={() => removeIngredient(index)}
              >
                삭제
              </RemoveButton>
            </div>
          );
        })}

        <AddButton
          type="button"
          onClick={() =>
            appendIngredient({
              name: "",
            })
          }
        >
          + 재료 추가
        </AddButton>

        <Label>조리 순서</Label>
        {stepFields.map((field, index) => {
          return (
            <div key={field.id}>
              <Input
                placeholder={`Step ${index + 1}`}
                {...register(`data.instructions.${index}.step` as const, {
                  required: true,
                })}
              />
              {errors?.data?.instructions?.[index]?.step ? "입력해주세요" : ""}
              <RemoveButton type="button" onClick={() => removeStep(index)}>
                삭제
              </RemoveButton>
            </div>
          );
        })}

        <AddButton
          type="button"
          onClick={() =>
            appendStep({
              step: "",
            })
          }
        >
          + 순서 추가
        </AddButton>

        <Label>꿀팁</Label>

        <TextArea {...register("data.tips", { required: true })} rows={3} />

        {errors?.data?.tips ? "입력해주세요" : ""}
        <Button type="submit">레시피 수정</Button>
      </Container>
    </form>
  );
};

export default RecipeUpdatePage;
