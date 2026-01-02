import React from "react";
import {
  ChatContainer,
  ChatInput,
  EditButton,
  EmojiProfile,
  InputContainer,
  MessageArea,
  MessageBubble,
  MessageRow,
  SendButton,
} from "./styled";
import useChatBotLogic from "./hook";
import { useDispatch } from "react-redux";
import { setTempRecipe } from "../../services/tempRecipeSlice";
import { Link, useNavigate } from "react-router-dom";
import { GetRecipeType } from "../../services/recipeSlice/types";

export default function ChatUI() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { register, handleSubmit, messages } = useChatBotLogic();
  console.log(messages);

  const handleMoveToCreate = (msg: any) => {
    dispatch(setTempRecipe(msg)); // 레시피를 Redux에 저장
    navigate("/recipes/new");
  };

  return (
    <ChatContainer>
      <MessageArea>
        {messages.map((msg, idx) => (
          <MessageRow key={idx} sender={msg.sender}>
            {msg.sender === "bot" && msg.text.trim() !== "" && (
              <EmojiProfile sender={msg.sender}>🐭</EmojiProfile>
            )}
            <div style={{ display: "flex", flexDirection: "column" }}>
              {/* 일반 텍스트 */}
              {msg.text.trim() !== "" && (
                <MessageBubble
                  sender={msg.sender}
                  style={{ whiteSpace: "pre-wrap" }}
                >
                  {msg.text}
                </MessageBubble>
              )}

              {/* DB 카드 */}
              {msg.type === "db" && (
                <div style={{ marginTop: "10px", width: "100%" }}>
                  <DBRecipeCard recipes={msg.recipe} />
                </div>
              )}
            </div>
            {/* bot 메시지에서만 보이도록 */}
            {msg.sender === "bot" && msg.text.trim() !== "" && (
              <EditButton
                onClick={() => {
                  handleMoveToCreate(msg);
                }}
              >
                ✏️
              </EditButton>
            )}
          </MessageRow>
        ))}
      </MessageArea>

      <form onSubmit={handleSubmit}>
        <InputContainer>
          <ChatInput
            {...register("message")}
            placeholder="라따에게 재료를 입력해보세요 🍅"
          />
          <SendButton type="submit">전송</SendButton>
        </InputContainer>
      </form>
    </ChatContainer>
  );
}

// // DB 레시피 카드 컴포넌트
// function DBRecipeCard({ recipes }: { recipes: GetRecipeType[] | undefined }) {
//   return (
//     <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
//       {recipes?.map((recipe) => (
//         <div
//           key={recipe.id}
//           style={{
//             border: "1px solid #ddd",
//             padding: "8px 12px",
//             borderRadius: "8px",
//             background: "#fff",
//           }}
//         >
//           <strong>{recipe.title}</strong>
//           <img
//             src={
//               recipe?.imageUrl ? `http://localhost:8080${recipe?.imageUrl}` : ""
//             }
//             width="200px"
//             alt={recipe?.title}
//           />
//           <p style={{ fontSize: "13px", color: "#777" }}>
//             {recipe.ingredients
//               ?.slice(0, 3)
//               .map((item) => item.name)
//               .join(", ")}

//             {recipe.ingredients?.length > 3 && " ..."}
//           </p>
//         </div>
//       ))}
//     </div>
//   );
// }

function DBRecipeCard({ recipes }: { recipes: GetRecipeType[] | undefined }) {
  return (
    <div
      style={{
        // width: "100",
        display: "flex",
        gap: "12px",
        overflowX: "auto",
        padding: "12px 0",
      }}
    >
      {recipes?.map((recipe) => (
        <Link to={`/recipe/${recipe.id}`}>
          <div
            key={recipe.id}
            style={{
              width: "220px",
              border: "1px solid #ddd",
              borderRadius: "12px",
              background: "#fff",
              padding: "10px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <img
              src={
                recipe?.imageUrl
                  ? `http://localhost:8080${recipe?.imageUrl}`
                  : ""
              }
              alt={recipe?.title}
              width="200px"
              style={{
                borderRadius: "10px",
                marginBottom: "10px",
                objectFit: "cover",
              }}
            />

            <strong style={{ fontSize: 15 }}>{recipe.title}</strong>

            <p
              style={{
                fontSize: "12px",
                color: "#777",
                marginTop: "5px",
                lineHeight: 1.3,
              }}
            >
              {recipe.ingredients
                ?.slice(0, 3)
                .map((i) => i.name)
                .join(", ")}
              {recipe.ingredients?.length > 3 && " ..."}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
