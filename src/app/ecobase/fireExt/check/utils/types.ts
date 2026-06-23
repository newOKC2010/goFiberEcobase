export interface FireCheckData {
  id: number;
  extinguisher_id: number;
  extinguisher_code: string;
  inspected_at: string;
  hose_ok: boolean | null;
  handle_ok: boolean | null;
  body_ok: boolean | null;
  gauge_ok: boolean | null;
  obstruction_ok: boolean | null;
  inspector_id: number | null;
  created_at: string;
}

export interface FireCheckViewsQuery {
  extinguisher_id?: number;
  start_date?: string;
  end_date?: string;
  page?: number;
  limit?: number;
}

export interface FireCheckViewsResponse {
  success: boolean;
  message: string;
  data?: FireCheckData[];
  total_count?: number;
  total_pages?: number;
  current_page?: number;
}

export interface FireCheckAddRequest {
  extinguisher_id: number;
  inspected_at: string;
  hose_ok?: boolean;
  handle_ok?: boolean;
  body_ok?: boolean;
  gauge_ok?: boolean;
  obstruction_ok?: boolean;
}

export interface FireCheckUpdateRequest {
  id: number;
  inspected_at?: string;
  hose_ok?: boolean;
  handle_ok?: boolean;
  body_ok?: boolean;
  gauge_ok?: boolean;
  obstruction_ok?: boolean;
}
