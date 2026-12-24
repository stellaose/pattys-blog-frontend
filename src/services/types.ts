import { ReactNode } from "react";

export interface ApiError {
  status: number;
  data: {
    message: string;
    name?: string;
  };
}

export type ErrorResponse = {
  response: {
    data: {
      message: string;
      error: string;
    };
  };
};

export type ChildrenProps = {
  children?: ReactNode;
  component?: any;
};

export type BlogParams = {
  keyword?: string;
  category?: string;
  page?: number;
  limit?: number;
  sort?: string;
};

export type SignupFormData = {
  first_name: string;
  last_name: string;
  user_name: string;
  gender: string;
  phone_number: string;
  email: string;
  password: string;
  confirm_password: string;
  image?: File | null;
  bio?: string;
};

export type LikeStatus = "like" | "dislike" | "none";
