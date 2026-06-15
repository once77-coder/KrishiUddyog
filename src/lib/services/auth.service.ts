import api from '@/lib/api';
import { AuthResponse, LoginCredentials, RegisterData, User } from '@/types/auth.types';
import { ApiResponse } from './types';

export const authApi = {
  login: (credentials: LoginCredentials) =>
    api.post<ApiResponse<AuthResponse>>('/auth/login', credentials),

  register: (data: RegisterData) =>
    api.post<ApiResponse<AuthResponse>>('/auth/register', data),

  logout: () => api.delete<ApiResponse<null>>('/auth/logout'),

  getProfile: () => api.get<ApiResponse<User>>('/auth/profile'),

  updateProfile: (payload: FormData | Partial<User>, headers?: Record<string, string>) =>
    api.put<ApiResponse<User>>('/auth/profile', payload, headers ? { headers } : undefined),
};
