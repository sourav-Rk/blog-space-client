export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const ENDPOINTS = {
  AUTH: {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh",
    ME: "/auth/me",
  },
  POSTS: {
    BASE: "/post",
    MY_POSTS: "/post/my-posts",
    BY_ID: (id: string) => `/post/${id}`,
  },
} as const;
