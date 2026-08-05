import api from '@/lib/api';
import { MandiFilters, MandiPrice, TrendingCommodity } from '@/types/mandi.types';
import { ApiResponse } from './types';

export const mandiApi = {
  getPrices: (filters: MandiFilters = {}) => {
    const params = new URLSearchParams();
    if (filters.commodity) params.set('commodity', filters.commodity);
    if (filters.state) params.set('state', filters.state);
    if (filters.district) params.set('district', filters.district);
    const query = params.toString();
    return api.get<ApiResponse<MandiPrice[]>>(`/mandi/prices${query ? `?${query}` : ''}`);
  },

  getTrending: () => api.get<ApiResponse<TrendingCommodity[]>>('/mandi/trending'),

  getCommodities: () => api.get<ApiResponse<string[]>>('/mandi/commodities'),
};
