import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';
import { ViewsQuery, ViewsResponse } from '@/app/ecobase/water/manage/utils/types';

const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return document.cookie
      .split('; ')
      .find(row => row.startsWith('auth_token='))
      ?.split('=')[1];
  }
  return null;
};

export const getWaterViewsData = async (query: ViewsQuery): Promise<ViewsResponse> => {
  const token = getAuthToken();
  const params = new URLSearchParams();

  if (query.start_date) params.append('start_date', query.start_date);
  if (query.end_date) params.append('end_date', query.end_date);
  if (query.start_time) params.append('start_time', query.start_time);
  if (query.end_time) params.append('end_time', query.end_time);
  if (query.page) params.append('page', String(query.page));
  if (query.limit) params.append('limit', String(query.limit));

  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.WATER_MANAGE.VIEWS}?${params}`, {
    headers: { 'Authorization': `Bearer ${token}` },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
  return data;
};
