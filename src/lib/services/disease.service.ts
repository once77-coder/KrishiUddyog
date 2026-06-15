import api from '@/lib/api';
import { DiseaseReport } from '@/types/disease.types';
import { ApiResponse, PaginatedData } from './types';

export const diseaseApi = {
  detect: (formData: FormData) =>
    api.post<ApiResponse<DiseaseReport>>('/disease/detect', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 60000,
    }),

  getReports: (page = 1, limit = 10) =>
    api.get<ApiResponse<PaginatedData<DiseaseReport>>>(`/disease/reports?page=${page}&limit=${limit}`),

  getReportById: (id: string) =>
    api.get<ApiResponse<DiseaseReport>>(`/disease/reports/${id}`),
};
