import api from "./api";
import type {
  Post,
  Pagination,
  CreatePostData,
  UpdatePostData,
  ApiResponse,
  PaginatedResponse,
} from "../types";
import { ENDPOINTS } from "@/constants/endpoints";

interface PostsResponse {
  posts: Post[];
  pagination: Pagination;
}

export const getAllPosts = async (
  page: number = 1,
  limit: number = 10
): Promise<PostsResponse> => {
  const response = await api.get<PaginatedResponse<Post>>(ENDPOINTS.POSTS.BASE, {
    params: { page, limit },
  });

  return {
    posts: response.data.data,
    pagination: response.data.pagination,
  };
};

export const getPostById = async (id: string): Promise<Post> => {
  const response = await api.get<ApiResponse<Post>>(ENDPOINTS.POSTS.BY_ID(id));

  if (!response.data.data) {
    throw new Error(response.data.message || "Post not found");
  }

  return response.data.data;
};

export const getMyPosts = async (
  page: number = 1,
  limit: number = 10
): Promise<PostsResponse> => {
  const response = await api.get<PaginatedResponse<Post>>(ENDPOINTS.POSTS.MY_POSTS, {
    params: { page, limit },
  });

  return {
    posts: response.data.data,
    pagination: response.data.pagination,
  };
};

export const createPost = async (data: CreatePostData): Promise<void> => {
  const formData = new FormData();
  formData.append("title", data.title);
  formData.append("content", data.content);
  formData.append("image", data.image);

  await api.post<ApiResponse<Post>>(ENDPOINTS.POSTS.BASE, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const updatePost = async (id: string, data: UpdatePostData): Promise<void> => {
  const formData = new FormData();

  if (data.title) {
    formData.append("title", data.title);
  }
  if (data.content) {
    formData.append("content", data.content);
  }
  if (data.image) {
    formData.append("image", data.image);
  }

  await api.put<ApiResponse<Post>>(
    ENDPOINTS.POSTS.BY_ID(id),
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
};

export const deletePost = async (id: string): Promise<void> => {
  await api.delete(ENDPOINTS.POSTS.BY_ID(id));
};
