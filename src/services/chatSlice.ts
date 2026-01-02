// store/chatSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { GetRecipeType, RecipeType } from "./recipeSlice/types";

export type MessageType = {
  sender: "user" | "bot";
  text: string;
  type?: "db" | "gpt";
  recipe?: GetRecipeType[];
}; // DB 추천 레시피, GPT 창의적 레시피 구분 };

interface ChatState {
  messages: MessageType[];
}

const initialState: ChatState = {
  messages: [],
};

export const chatSlice = createSlice({
  name: "chat",
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<MessageType>) => {
      state.messages.push(action.payload);
    },
    appendToLastBotMessage: (state, action: PayloadAction<string>) => {
      const lastIndex = state.messages.length - 1;
      if (state.messages[lastIndex]?.sender === "bot") {
        state.messages[lastIndex].text += action.payload;
      }
    },
    clearMessages: (state) => {
      state.messages = [];
    },
  },
});

export const { addMessage, appendToLastBotMessage, clearMessages } =
  chatSlice.actions;
export default chatSlice.reducer;
