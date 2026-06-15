import api from '@/lib/api';
import { WeatherData } from '@/types/weather.types';
import { ApiResponse } from './types';

export const weatherApi = {
  get: (lat?: number, lon?: number) => {
    const query = lat != null && lon != null ? `?lat=${lat}&lon=${lon}` : '';
    return api.get<ApiResponse<WeatherData>>(`/weather${query}`);
  },
};
