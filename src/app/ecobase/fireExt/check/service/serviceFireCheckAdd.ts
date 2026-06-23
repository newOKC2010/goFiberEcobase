import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';
import { FireCheckAddRequest } from '@/app/ecobase/fireExt/check/utils/types';

const getToken = () =>
  typeof window !== 'undefined'
    ? document.cookie.split('; ').find(r => r.startsWith('auth_token='))?.split('=')[1]
    : null;

export const addFireCheckData = async (req: FireCheckAddRequest): Promise<void> => {
  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.FIRE_CHECK_MANAGE.ADD}`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${getToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
};
