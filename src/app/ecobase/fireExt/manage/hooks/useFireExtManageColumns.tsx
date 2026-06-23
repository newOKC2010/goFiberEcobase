import { FireExtData } from '@/app/ecobase/fireExt/manage/utils/types';
import { USER_ROLES } from '@/global/globalAuth';

const THAI_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

const formatThaiDate = (dateStr: string | null): string => {
  if (!dateStr) return '-';
  const [year, month, day] = dateStr.split('-').map(Number);
  return `${day} ${THAI_MONTHS[month - 1]} ${String(year + 543).slice(-2)}`;
};

export const useFireExtManageColumns = (
  onEdit: (item: FireExtData) => void,
  onDelete: (item: FireExtData) => void,
  onQRCode: (item: FireExtData) => void,
  userRole?: string
) => {
  const canDelete = userRole === USER_ROLES.ADMIN || userRole === USER_ROLES.SUPER_ADMIN;

  return [
    { key: 'code', label: 'รหัสถัง' },
    { key: 'location', label: 'สถานที่', render: (item: FireExtData) => item.location ?? '-' },
    { key: 'type', label: 'ประเภท', render: (item: FireExtData) => item.type ?? '-' },
    { key: 'mfg_date', label: 'วันผลิต', render: (item: FireExtData) => formatThaiDate(item.mfg_date) },
    { key: 'expire_date', label: 'วันหมดอายุ', render: (item: FireExtData) => formatThaiDate(item.expire_date) },
    {
      key: '_actions',
      label: 'จัดการ',
      render: (item: FireExtData) => (
        <div className="flex items-center justify-center gap-1">
          <div className="group relative">
            <button
              onClick={() => onQRCode(item)}
              className="p-1.5 text-orange-500 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 700" }}>qr_code_2</span>
            </button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">
              QR Code
            </div>
          </div>
          <div className="group relative">
            <button
              onClick={() => onEdit(item)}
              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 700" }}>edit</span>
            </button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">
              แก้ไข
            </div>
          </div>
          {canDelete && (
            <div className="group relative">
              <button
                onClick={() => onDelete(item)}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 700" }}>delete</span>
              </button>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">
                ลบ
              </div>
            </div>
          )}
        </div>
      ),
    },
  ];
};
