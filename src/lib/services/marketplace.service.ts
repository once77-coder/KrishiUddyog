import api from '@/lib/api';
import { ApiResponse } from './types';

export const marketplaceApi = {
  getListings: (params: Record<string, string> = {}) => {
    const query = new URLSearchParams(params).toString();
    return api.get<ApiResponse<unknown[]>>(`/marketplace/listings${query ? `?${query}` : ''}`);
  },

  getListingById: (id: string) =>
    api.get<ApiResponse<unknown>>(`/marketplace/listings/${id}`),

  createListing: (formData: FormData) =>
    api.post<ApiResponse<unknown>>('/marketplace/listings', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  updateListing: (id: string, payload: unknown) =>
    api.put<ApiResponse<unknown>>(`/marketplace/listings/${id}`, payload),

  deleteListing: (id: string) =>
    api.delete<ApiResponse<null>>(`/marketplace/listings/${id}`),
};
