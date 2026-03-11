import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';
import { DashboardQuery, AverageResponse, SumResponse, StatusResponse, DailyResponse } from '@/app/ecobase/water/dashboard/utils/types';

const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return document.cookie
      .split('; ')
      .find(row => row.startsWith('auth_token='))
      ?.split('=')[1];
  }
  return null;
};

export const getAverageData = async (query: DashboardQuery): Promise<AverageResponse> => {
  const token = getAuthToken();
  const params = new URLSearchParams();
  
  if (query.start_date) params.append('start_date', query.start_date);
  if (query.end_date) params.append('end_date', query.end_date);
  if (query.start_time) params.append('start_time', query.start_time);
  if (query.end_time) params.append('end_time', query.end_time);

  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.WATER_DASHBOARD.AVERAGE}?${params}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
  return data;
};

export const getSumData = async (query: DashboardQuery): Promise<SumResponse> => {
  const token = getAuthToken();
  const params = new URLSearchParams();
  
  if (query.start_date) params.append('start_date', query.start_date);
  if (query.end_date) params.append('end_date', query.end_date);
  if (query.start_time) params.append('start_time', query.start_time);
  if (query.end_time) params.append('end_time', query.end_time);

  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.WATER_DASHBOARD.SUM}?${params}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
  return data;
};

export const getStatusData = async (query: DashboardQuery): Promise<StatusResponse> => {
  const token = getAuthToken();
  const params = new URLSearchParams();
  
  if (query.start_date) params.append('start_date', query.start_date);
  if (query.end_date) params.append('end_date', query.end_date);
  if (query.start_time) params.append('start_time', query.start_time);
  if (query.end_time) params.append('end_time', query.end_time);

  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.WATER_DASHBOARD.STATUS}?${params}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
  return data;
};

export const getDailyData = async (query: DashboardQuery): Promise<DailyResponse> => {
  const token = getAuthToken();
  const params = new URLSearchParams();

  if (query.start_date) params.append('start_date', query.start_date);
  if (query.end_date) params.append('end_date', query.end_date);
  if (query.start_time) params.append('start_time', query.start_time);
  if (query.end_time) params.append('end_time', query.end_time);

  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.WATER_DASHBOARD.DAILY}?${params}`, {
    headers: { 'Authorization': `Bearer ${token}` },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
  return data;
};
