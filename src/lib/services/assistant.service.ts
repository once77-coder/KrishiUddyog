import api from '@/lib/api';
import { ApiResponse } from './types';

export const assistantApi = {
  chat: (payload: { message: string; language?: string; conversationId?: string }) =>
    api.post<ApiResponse<unknown>>('/assistant/chat', payload),

  getConversations: () => api.get<ApiResponse<unknown[]>>('/assistant/conversations'),

  getConversation: (id: string) =>
    api.get<ApiResponse<unknown>>(`/assistant/conversations/${id}`),

  deleteConversation: (id: string) =>
    api.delete<ApiResponse<null>>(`/assistant/conversations/${id}`),
};
