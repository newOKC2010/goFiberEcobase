import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';
import { FireCheckViewsQuery, FireCheckViewsResponse } from '@/app/ecobase/fireExt/check/utils/types';

const getToken = () =>
  typeof window !== 'undefined'
    ? document.cookie.split('; ').find(r => r.startsWith('auth_token='))?.split('=')[1]
    : null;

export const getFireCheckViewsData = async (query: FireCheckViewsQuery): Promise<FireCheckViewsResponse> => {
  const params = new URLSearchParams();
  if (query.extinguisher_id) params.append('extinguisher_id', String(query.extinguisher_id));
  if (query.start_date) params.append('start_date', query.start_date);
  if (query.end_date) params.append('end_date', query.end_date);
  if (query.page) params.append('page', String(query.page));
  if (query.limit) params.append('limit', String(query.limit));

  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.FIRE_CHECK_MANAGE.VIEWS}?${params}`, {
    headers: { 'Authorization': `Bearer ${getToken()}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
  return data;
};
