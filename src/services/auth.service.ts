import api from "./api";
import type {
  LoginCredentials,
  RegisterData,
  AuthResponse,
  User,
  RefreshTokenResponse,
  ApiResponse,
} from "../types";
import { ENDPOINTS } from "@/constants/endpoints";

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const response = await api.post<ApiResponse<AuthResponse>>(
    ENDPOINTS.AUTH.LOGIN,
    credentials
  );

  if (!response.data.data) {
    throw new Error(response.data.message || "Login failed");
  }

  return response.data.data;
};

export const register = async (data: RegisterData): Promise<AuthResponse> => {
  const response = await api.post<ApiResponse<AuthResponse>>(
    ENDPOINTS.AUTH.REGISTER,
    data
  );

  if (!response.data.data) {
    throw new Error(response.data.message || "Registration failed");
  }

  return response.data.data;
};

export const getCurrentUser = async (): Promise<User> => {
  const response = await api.get<ApiResponse<User>>(ENDPOINTS.AUTH.ME);

  if (!response.data.data) {
    throw new Error(response.data.message || "Failed to get user");
  }

  return response.data.data;
};

export const refreshToken = async (token: string): Promise<RefreshTokenResponse> => {
  const response = await api.post<ApiResponse<RefreshTokenResponse>>(
    ENDPOINTS.AUTH.REFRESH,
    { refreshToken: token }
  );

  if (!response.data.data) {
    throw new Error(response.data.message || "Token refresh failed");
  }

  return response.data.data;
};
