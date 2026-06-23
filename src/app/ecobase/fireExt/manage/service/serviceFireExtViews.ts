import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';
import { FireExtViewsQuery, FireExtViewsResponse } from '@/app/ecobase/fireExt/manage/utils/types';

const getToken = () =>
  typeof window !== 'undefined'
    ? document.cookie.split('; ').find(r => r.startsWith('auth_token='))?.split('=')[1]
    : null;

export const getFireExtViewsData = async (query: FireExtViewsQuery): Promise<FireExtViewsResponse> => {
  const params = new URLSearchParams();
  if (query.page) params.append('page', String(query.page));
  if (query.limit) params.append('limit', String(query.limit));

  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.FIRE_EXT_MANAGE.VIEWS}?${params}`, {
    headers: { 'Authorization': `Bearer ${getToken()}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
  return data;
};
