import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';
import { FireExtAddRequest } from '@/app/ecobase/fireExt/manage/utils/types';

const getToken = () =>
  typeof window !== 'undefined'
    ? document.cookie.split('; ').find(r => r.startsWith('auth_token='))?.split('=')[1]
    : null;

export const addFireExtData = async (req: FireExtAddRequest): Promise<void> => {
  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.FIRE_EXT_MANAGE.ADD}`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${getToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(req),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
};
