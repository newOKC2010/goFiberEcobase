export interface WasteData {
  id: number;
  checked_by: string;
  waste_type: string | null;
  amount: number;
  record_date: string;
  created_at: string;
  updated_at: string;
}

export interface WasteViewsQuery {
  start_date?: string;
  end_date?: string;
  page?: number;
  limit?: number;
}

export interface WasteViewsResponse {
  success: boolean;
  message: string;
  data?: WasteData[];
  total_count?: number;
  total_pages?: number;
  current_page?: number;
}

export interface WasteAddRequest {
  waste_type_id: number;
  amount: number;
  record_date: string;
}

export interface WasteUpdateRequest {
  id: number;
  amount: number;
}
