export interface SignUpType {
  email: string;
  password: string;
  username: string;
}
export interface SignUpFormType {
  password: string;
  name: string;
  phone: string;
  studentId: number;
  department: string;
}
export interface LoginType {
  email: string;
  password: string;
}

export interface AccessTokenType {
  accessToken: string;
}
export interface SendEmailType {
  email: string;
  emailPurpose: string;
  // verifyPurpose: FORGOT_PASSWORD,SIGNUP
}
export interface VerifyEmailType {
  email: string;
  randomNumber: string;
  emailPurpose: string;
  // verifyPurpose: FORGOT_PASSWORD,SIGNUP
}

export interface UserRecipe {
  id: number;
  title: string;
  imageUrl: string;
  authorName: string;
  createdAt: string;
}
export interface UserType {
  id: number;
  email: string;
  username: string;
  recipes: UserRecipe[];
}

export interface ChangePwType {
  cureentPassword: string;
  changePassword: string;
}

export interface UserBadgeType {
  id: number;
  badgeName: string;
  description: string;
  rankingType: string;
  recipeTitle: string;
  recipeId: number;
}

export interface ChatResopnseType {
  message: string;
}
