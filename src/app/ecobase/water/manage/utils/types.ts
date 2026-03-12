export interface EcobaseData {
  id: number;
  checked_by: string;
  checked_date: string;
  checked_time: string;
  electricity_usage: number | null;
  water_usage: number | null;
  wastewater_inflow: number | null;
  wastewater_outflow: number | null;
  chemical_usage: number | null;
  treatment_system_status: string | null;
  water_pump_status: string | null;
  aerator_status: string | null;
  wastewater_mixer_status: string | null;
  chemical_mixer_status: string | null;
  sludge_pump_status: string | null;
  ph_value: number | null;
  sludge_removal: number | null;
  residual_chlorine: number | null;
  created_at: string;
  updated_at: string;
}

export interface ViewsQuery {
  start_date?: string;
  end_date?: string;
  start_time?: string;
  end_time?: string;
  page?: number;
  limit?: number;
}

export interface ViewsResponse {
  success: boolean;
  message: string;
  data?: EcobaseData[];
  total_count?: number;
  total_pages?: number;
  current_page?: number;
}
