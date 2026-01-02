import { SubmitHandler, useForm } from "react-hook-form";
import {
  CommentRequestType,
  CommentType,
} from "../../services/commentSlice/types";
import {
  useCreateCommentMutation,
  useDeleteCommentMutation,
  useGetCommentsQuery,
  useUpdateCommentMutation,
} from "../../services/commentSlice/commentSlice";
import { useSelector } from "react-redux";
import { selectUser } from "../../services/userSlice/userTokenSlice";
import { useGetUserInfoQuery } from "../../services/userSlice/userSlice";

const useCommentLogic = (
  recipeId: number,
  refetch: () => Promise<any>,
  setReplyOpen?: React.Dispatch<React.SetStateAction<boolean>>,
  setEditOpen?: React.Dispatch<React.SetStateAction<boolean>>,
  setRepliesVisible?: React.Dispatch<React.SetStateAction<boolean>>,
  comment?: CommentType
) => {
  const { accessToken } = useSelector(selectUser);
  const [requestComment] = useCreateCommentMutation();
  const [requestUpdateComment] = useUpdateCommentMutation();
  const [requestDeleteComment] = useDeleteCommentMutation();
  const { data } = useGetCommentsQuery(
    { recipeId },
    {
      refetchOnMountOrArgChange: false,
    }
  );
  const { data: userData } = useGetUserInfoQuery(accessToken);

  /* 작성자인지 확인 */
  const isAuthor = comment?.authorEmail == userData?.email;
  /* 새 댓글 react-hook-form */
  const {
    reset: resetComment,
    register: registerComment,
    handleSubmit: handleSubmitComment,
  } = useForm<{ content: string }>({
    defaultValues: { content: "" },
    mode: "onChange",
  });
  /* 새 대댓글 react-hook-form */
  const {
    reset: resetComment2,
    register: registerComment2,
    handleSubmit: handleSubmitComment2,
  } = useForm<CommentRequestType>({
    mode: "onChange",
  });
  /* 댓글 수정 react-hook-form */
  const {
    reset: resetUpdate,
    register: registerUpdate,
    handleSubmit: handleSubmitUpdate,
  } = useForm<CommentRequestType>({
    defaultValues: { content: comment?.content },
  });

  /* 새 댓글 입력 handleSubmit */
  const onCommentHandler: SubmitHandler<{ content: string }> = async (
    contentData
  ) => {
    try {
      if (!contentData.content.trim()) return;
      const data: CommentRequestType = {
        content: contentData.content,
        parentId: null,
      };
      await requestComment({ recipeId, data, accessToken }).unwrap().then(); // ✅ 기다렸다가
      await refetch(); // ✅ 그 다음 실행
      resetComment();
    } catch (error) {
      alert("로그인 한 후 이용해주세요");
    }
  };

  /* 새 대댓글 입력 handleSubmit */
  const onComment2Handler: SubmitHandler<CommentRequestType> = async (data) => {
    try {
      // parentId 0이면 null로 변환

      if (!data.content.trim()) return;

      await requestComment({ recipeId, data, accessToken }).unwrap().then(); // ✅ 기다렸다가
      refetch(); // ✅ 그 다음 실행
      resetComment2();
      setReplyOpen?.(false);
      setRepliesVisible?.(true);
    } catch (error) {
      alert("로그인 한 후 이용해주세요");
    }
  };
  /* 댓글 수정 handleSubmit */
  const onCommentUpdateHandler: SubmitHandler<CommentRequestType> = async (
    data
  ) => {
    try {
      // parentId 0이면 null로 변환
      const parsedData = {
        content: data.content,
        parentId: data.parentId === 0 ? null : data.parentId,
      };

      // 이제 API 호출
      const requestData = {
        recipeId,
        commentId: comment?.id,
        data: parsedData,
        accessToken,
      };

      if (!data.content.trim()) return;

      await requestUpdateComment(requestData).unwrap().then(); // ✅ 기다렸다가
      refetch(); // ✅ 그 다음 실행
      setEditOpen?.(false);
    } catch (error) {
      alert("로그인 한 후 이용해주세요");
    }
  };

  /* 🧾 댓글 / 대댓글 삭제 handle */
  const onCommentDeleteHandler = async (commentId: number) => {
    try {
      if (!window.confirm("정말 삭제하시겠습니까?")) return;
      await requestDeleteComment({ recipeId, commentId, accessToken }).unwrap();
      await refetch();
    } catch (error) {
      alert("삭제 중 오류가 발생했습니다.");
    }
  };
  return {
    registerComment,
    handleSubmit: handleSubmitComment(onCommentHandler),
    registerComment2,
    handleSubmit2: handleSubmitComment2(onComment2Handler),
    handleSubmitUpdate: handleSubmitUpdate(onCommentUpdateHandler),
    registerUpdate,
    resetUpdate,
    onCommentDeleteHandler,
    data,
    isAuthor,
  };
};

export default useCommentLogic;
