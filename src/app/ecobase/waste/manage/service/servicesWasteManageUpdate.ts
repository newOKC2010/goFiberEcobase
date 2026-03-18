import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';
import { WasteUpdateRequest } from '@/app/ecobase/waste/manage/utils/types';

const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return document.cookie.split('; ').find(r => r.startsWith('auth_token='))?.split('=')[1];
  }
  return null;
};

export const updateWasteData = async (req: WasteUpdateRequest): Promise<void> => {
  const token = getAuthToken();
  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.WASTE_MANAGE.UPDATE}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify(req),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
};
