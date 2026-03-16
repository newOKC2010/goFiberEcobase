export interface WasteSumData {
  year: number;
  month: number;
  waste_general_sum: number;
  waste_recycle_sum: number;
  waste_danger_sum: number;
  waste_inject_sum: number;
}

export interface WasteDashboardQuery {
  start_date?: string;
  end_date?: string;
}

export interface WasteDashboardResponse {
  success: boolean;
  message: string;
  data?: WasteSumData[];
}
