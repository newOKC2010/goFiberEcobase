export interface DashboardQuery {
  start_date?: string;
  end_date?: string;
  start_time?: string;
  end_time?: string;
}

export interface AverageData {
  electricity_usage_avg: number | null;
  water_usage_avg: number | null;
  wastewater_inflow_avg: number | null;
  wastewater_outflow_avg: number | null;
  chemical_usage_avg: number | null;
  ph_value_avg: number | null;
  sludge_removal_avg: number | null;
  residual_chlorine_avg: number | null;
}

export interface MonthlySumData {
  year: number;
  month: number;
  electricity_usage_sum: number | null;
  water_usage_sum: number | null;
  wastewater_inflow_sum: number | null;
  wastewater_outflow_sum: number | null;
  chemical_usage_sum: number | null;
  sludge_removal_sum: number | null;
}

export interface StatusCount {
  normal: number | null;
  abnormal: number | null;
  maintenance: number | null;
  not_in_use: number | null;
  none: number | null;
}

export interface StatusPercentageData {
  treatment_system: StatusCount | null;
  water_pump: StatusCount | null;
  aerator: StatusCount | null;
  wastewater_mixer: StatusCount | null;
  chemical_mixer: StatusCount | null;
  sludge_pump: StatusCount | null;
}

export interface AverageResponse {
  success: boolean;
  message: string;
  data?: AverageData;
}

export interface SumResponse {
  success: boolean;
  message: string;
  data?: MonthlySumData[];
}

export interface StatusResponse {
  success: boolean;
  message: string;
  data?: StatusPercentageData;
}

export interface DailyData {
  year: number;
  month: number;
  day: number;
  electricity_usage_sum: number | null;
  water_usage_sum: number | null;
  wastewater_inflow_sum: number | null;
  wastewater_outflow_sum: number | null;
  chemical_usage_sum: number | null;
  sludge_removal_sum: number | null;
  treatment_system_status_name: string | null;
  water_pump_status_name: string | null;
  aerator_status_name: string | null;
  wastewater_mixer_status_name: string | null;
  chemical_mixer_status_name: string | null;
  sludge_pump_status_name: string | null;
}

export interface DailyResponse {
  success: boolean;
  message: string;
  data?: DailyData[];
}
