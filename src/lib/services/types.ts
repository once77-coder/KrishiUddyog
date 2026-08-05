export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
}

export interface PaginatedData<T> {
  data: T[];
  total: number;
  page: number;
  pages: number;
}
