import { WasteData } from '@/app/ecobase/waste/manage/utils/types';
import { USER_ROLES } from '@/global/globalAuth';

const WASTE_TYPE_BADGE: Record<string, string> = {
  'ขยะทั่วไป': 'bg-green-50 text-green-700',
  'ขยะรีไซเคิล': 'bg-blue-50 text-blue-700',
  'ขยะอันตราย': 'bg-red-50 text-red-700',
  'ขยะติดเชื้อ': 'bg-yellow-50 text-yellow-700',
};

const THAI_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

const formatThaiDate = (dateStr: string): string => {
  if (!dateStr) return '-';
  const [year, month, day] = dateStr.split('-').map(Number);
  const thaiMonth = THAI_MONTHS[month - 1];
  const shortYear = String(year + 543).slice(-2);
  return `${day} ${thaiMonth} ${shortYear}`;
};

export const useWasteManageColumns = (
  onEdit: (item: WasteData) => void,
  onDelete: (item: WasteData) => void,
  userRole?: string
) => {
  const canDelete = userRole === USER_ROLES.ADMIN || userRole === USER_ROLES.SUPER_ADMIN;

  return [
    { key: 'checked_by', label: 'บันทึกโดย' },
    {
      key: 'waste_type',
      label: 'ประเภทขยะ',
      render: (item: WasteData) => {
        const label = item.waste_type ?? '-';
        const badge = WASTE_TYPE_BADGE[label] ?? 'bg-gray-100 text-gray-600';
        return (
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${badge}`}>
            {label}
          </span>
        );
      },
    },
    {
      key: 'amount',
      label: 'ปริมาณ (กก.)',
      render: (item: WasteData) => (
        <span className="font-bold">
          {item.amount != null ? item.amount.toLocaleString('th-TH') : '-'}
        </span>
      ),
    },
    {
      key: 'record_date',
      label: 'วันที่บันทึก',
      render: (item: WasteData) => formatThaiDate(item.record_date),
    },
    {
      key: '_actions',
      label: 'จัดการ',
      render: (item: WasteData) => (
        <div className="flex items-center justify-center gap-1">
          <div className="group relative">
            <button
              onClick={() => onEdit(item)}
              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 700" }}>
                edit
              </span>
            </button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">
              แก้ไขข้อมูล
            </div>
          </div>

          {canDelete && (
            <div className="group relative">
              <button
                onClick={() => onDelete(item)}
                className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 700" }}>
                  delete
                </span>
              </button>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">
                ลบข้อมูล
              </div>
            </div>
          )}
        </div>
      ),
    },
  ];
};
