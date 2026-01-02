import { useRef, useEffect } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../store/store";
import { addMessage, appendToLastBotMessage } from "../../services/chatSlice";
import { GetRecipeType, RecipeType } from "../../services/recipeSlice/types";

const useChatBotLogic = () => {
  const dispatch = useDispatch<AppDispatch>();
  const messages = useSelector((state: RootState) => state.chat.messages);
  const { register, handleSubmit, reset } = useForm<{ message: string }>();
  const eventSourceRef = useRef<EventSource | null>(null);

  const onChatHandler: SubmitHandler<{ message: string }> = async (data) => {
    const userMessage = data.message;

    if (!userMessage) return;

    // 기존 SSE 연결 종료
    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }

    // 유저 메시지 추가
    dispatch(addMessage({ sender: "user", text: userMessage }));
    // bot 초기 메시지 추가
    dispatch(addMessage({ sender: "bot", text: "" }));

    try {
      const eventSource = new EventSource(
        `http://localhost:8080/bot/stream?prompt=${encodeURIComponent(
          userMessage
        )}`
      );

      // 🔥 DB 추천 레시피 받기
      eventSource.addEventListener("db", (event: MessageEvent) => {
        try {
          const recipes: GetRecipeType[] = JSON.parse(event.data);
          console.log("📌 DB 추천 레시피:", recipes);

          // DB 추천 레시피 하나의 메시지에 recipe 배열로 저장
          dispatch(
            addMessage({
              sender: "bot",
              text: "",
              type: "db",
              recipe: recipes,
            })
          );
        } catch (e) {
          console.error("DB event parse error", e);
        }
      });

      eventSourceRef.current = eventSource;

      eventSource.onmessage = (event) => {
        let chunk = event.data;

        if (!chunk || chunk.trim() === "") return; // <- 추가

        if (chunk === "[DONE]" || chunk.includes("[DONE]")) {
          eventSource.close();
          eventSourceRef.current = null;
          return;
        }

        // 백엔드에서 보낸 치환된 값 복원
        chunk = chunk.replace(/<SPACE>/g, " ").replace(/<BR>/g, "\n");

        // 마지막 bot 메시지에 append
        dispatch(appendToLastBotMessage(chunk));
      };

      eventSource.onopen = () => {
        console.log("SSE 연결 시작 🚀");
      };

      eventSource.onerror = (error) => {
        console.error("SSE 에러:", error);
        eventSource.close();
        eventSourceRef.current = null;

        // 비어있으면 에러 메시지
        const lastMsg = messages[messages.length - 1];
        if (!lastMsg || lastMsg.text === "") {
          dispatch(appendToLastBotMessage("라따가 말을 잃었어 🥲"));
        }
      };
    } catch (err) {
      console.error("채팅 에러:", err);
      dispatch(appendToLastBotMessage("라따가 말을 잃었어 🥲"));
    } finally {
      reset();
    }
  };

  // 컴포넌트 언마운트 시 SSE 연결 정리
  useEffect(() => {
    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }
    };
  }, []);

  return { register, handleSubmit: handleSubmit(onChatHandler), messages };
};

export default useChatBotLogic;
