import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';

const getToken = () =>
  typeof window !== 'undefined'
    ? document.cookie.split('; ').find(r => r.startsWith('auth_token='))?.split('=')[1]
    : null;

export const deleteFireCheckData = async (id: number): Promise<void> => {
  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.FIRE_CHECK_MANAGE.DELETE}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${getToken()}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ id }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
};
