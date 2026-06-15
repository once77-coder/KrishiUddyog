import api from '@/lib/api';
import { ApiResponse } from './types';

export const communityApi = {
  getPosts: () => api.get<ApiResponse<unknown[]>>('/community'),

  createPost: (payload: { title: string; content: string; tags?: string[] }) =>
    api.post<ApiResponse<unknown>>('/community', payload),

  toggleLike: (postId: string) =>
    api.post<ApiResponse<unknown>>(`/community/${postId}/like`),

  addComment: (postId: string, content: string) =>
    api.post<ApiResponse<unknown>>(`/community/${postId}/comment`, { content }),
};
