import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';
import { AddRequest, AddResponse } from '@/app/ecobase/water/manage/utils/types';

const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return document.cookie
      .split('; ')
      .find(row => row.startsWith('auth_token='))
      ?.split('=')[1];
  }
  return null;
};

export const addWaterData = async (req: AddRequest): Promise<AddResponse> => {
  const token = getAuthToken();

  const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.WATER_MANAGE.ADD}`, {
    method: 'POST',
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
