export interface FireExtData {
  id: number;
  code: string;
  location: string | null;
  type: string | null;
  mfg_date: string | null;
  expire_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface FireExtViewsQuery {
  page?: number;
  limit?: number;
}

export interface FireExtViewsResponse {
  success: boolean;
  message: string;
  data?: FireExtData[];
  total_count?: number;
  total_pages?: number;
  current_page?: number;
}

export interface FireExtAddRequest {
  code: string;
  location?: string;
  type?: string;
  mfg_date?: string;
  expire_date?: string;
}

export interface FireExtUpdateRequest {
  id: number;
  code?: string;
  location?: string;
  type?: string;
  mfg_date?: string;
  expire_date?: string;
}
