export interface CommentRequestType {
  content: string;
  parentId: number | null;
}

export interface CommentType {
  id: number;
  content: string;
  author: string;
  authorEmail: string;
  replies: CommentType[];
  createdAt: string;
  parentId: number | null;
  deleted: boolean;
}
