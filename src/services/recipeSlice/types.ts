export interface RecipeType {
  title: string;
  ingredients: { name: string }[];
  instructions: { step: string }[];
  tips: string;
}

// 확장 타입 (이미지 포함)
export type RecipeFormType = {
  data: RecipeType; // JSON 데이터
  imageFile: FileList; // <input type="file" />로 받으면 FileList
  imageUrl?: string;
};

export interface GetRecipeType {
  id: number;
  title: string;
  ingredients: { name: string }[];
  instructions: { step: string }[];
  tips: string;
  author: string;
  authorName: string;
  imageUrl: string;
  likeCount: number;
  viewCount: number;
  createdAt: string;
}

export interface GetRecipeRank {
  rank: number;
  rankingType: string;
  likeCount: number;
  recipeId: number;
  title: string;
  imageUrl: string;
}
