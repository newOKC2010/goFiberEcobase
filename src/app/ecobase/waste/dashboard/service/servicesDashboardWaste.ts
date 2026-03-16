import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';
import { WasteDashboardQuery, WasteDashboardResponse } from '@/app/ecobase/waste/dashboard/utils/types';

const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return document.cookie.split('; ').find(r => r.startsWith('auth_token='))?.split('=')[1];
  }
  return null;
};

export const getWasteSumData = async (query: WasteDashboardQuery): Promise<WasteDashboardResponse> => {
  const token = getAuthToken();
  const params = new URLSearchParams();

  if (query.start_date) params.append('start_date', query.start_date);
  if (query.end_date) params.append('end_date', query.end_date);

  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.WASTE_DASHBOARD.SUM}?${params}`, {
    headers: { 'Authorization': `Bearer ${token}` },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
  return data;
};
