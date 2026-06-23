import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';
import { FireCheckUpdateRequest } from '@/app/ecobase/fireExt/check/utils/types';

const getToken = () =>
  typeof window !== 'undefined'
    ? document.cookie.split('; ').find(r => r.startsWith('auth_token='))?.split('=')[1]
    : null;

export const updateFireCheckData = async (req: FireCheckUpdateRequest): Promise<void> => {
  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.FIRE_CHECK_MANAGE.UPDATE}`, {
    method: 'PUT',
    headers: { 'Authorization': `Bearer ${getToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
};
