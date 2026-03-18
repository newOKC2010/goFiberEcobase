import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';

const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return document.cookie.split('; ').find(r => r.startsWith('auth_token='))?.split('=')[1];
  }
  return null;
};

export const deleteWasteData = async (id: number): Promise<void> => {
  const token = getAuthToken();
  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.WASTE_MANAGE.DELETE}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ id }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
};
