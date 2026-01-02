import styled from "styled-components";
import { theme } from "../../../styles/theme";
import { RecipeCreateInput } from "../../../components/input/Input";

export const Container = styled.div`
  max-width: 800px;
  margin: 2rem auto;
  padding: 2rem;
  background: ${theme.colors.subColor2};
  border-radius: 16px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

export const Label = styled.label`
  display: block;
  margin-top: 1rem;
  font-weight: bold;
  color: ${theme.colors.subText1};
`;

export const TitleInput = styled(RecipeCreateInput).attrs({
  placeholder: "제목을 입력하세요",
  maxLength: 100,
})``;

export const Input = styled.input`
  width: 100%;
  padding: 0.6rem;
  margin-top: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 8px;
`;

export const TextArea = styled.textarea`
  width: 100%;
  padding: 0.6rem;
  margin-top: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  resize: vertical;
`;

export const Button = styled.button`
  margin-top: 1.5rem;
  background-color: ${theme.colors.mainColor};
  color: white;
  border: none;
  padding: 0.8rem 1.5rem;
  border-radius: 12px;
  cursor: pointer;
  font-weight: bold;
`;

export const AddButton = styled.button`
  margin-top: 0.5rem;
  background: none;
  color: ${theme.colors.mainColor};
  border: 1px dashed ${theme.colors.mainColor};
  padding: 0.4rem 1rem;
  border-radius: 8px;
  cursor: pointer;
`;

export const RemoveButton = styled.button`
  margin-left: 0.5rem;
  background: none;
  color: red;
  border: none;
  cursor: pointer;
`;

export const ImagePreview = styled.img`
  width: 100%;
  max-height: 300px;
  object-fit: contain;
  border-radius: 12px;
  margin-top: 1rem;
`;
