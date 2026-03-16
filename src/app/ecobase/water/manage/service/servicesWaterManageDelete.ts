import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';
import { DeleteRequest, DeleteResponse } from '@/app/ecobase/water/manage/utils/types';

const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return document.cookie
      .split('; ')
      .find(row => row.startsWith('auth_token='))
      ?.split('=')[1];
  }
  return null;
};

export const deleteWaterData = async (id: number): Promise<DeleteResponse> => {
  const token = getAuthToken();
  const req: DeleteRequest = { id };

  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.WATER_MANAGE.DELETE}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(req),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'เกิดข้อผิดพลาด');
  return data;
};
