import api from '@/lib/api';
import { ApiResponse } from './types';

export interface TransportRoute {
  _id: string;
  pickupLocation: string;
  dropoffLocation: string;
  date: string;
  weight: string;
  status: string;
  driverName?: string;
  rating?: string;
  price?: string;
}

export const logisticsApi = {
  getRoutes: (search = '') =>
    api.get<ApiResponse<TransportRoute[]>>(`/logistics?search=${encodeURIComponent(search)}`),

  createRoute: (payload: {
    pickupLocation: string;
    dropoffLocation: string;
    date: string;
    weight: string;
  }) => api.post<ApiResponse<TransportRoute>>('/logistics', payload),
};
