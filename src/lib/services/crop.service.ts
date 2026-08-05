import api from '@/lib/api';
import { CropRecommendInput, CropRecommendation, SeasonalCalendar } from '@/types/crop.types';
import { ApiResponse, PaginatedData } from './types';

export const cropApi = {
  recommend: (input: CropRecommendInput) =>
    api.post<ApiResponse<CropRecommendation>>('/crop/recommend', input),

  getHistory: (page = 1, limit = 10) =>
    api.get<ApiResponse<PaginatedData<CropRecommendation>>>(`/crop/history?page=${page}&limit=${limit}`),

  getCalendar: (state?: string) => {
    const query = state ? `?state=${encodeURIComponent(state)}` : '';
    return api.get<ApiResponse<SeasonalCalendar>>(`/crop/calendar${query}`);
  },
};
