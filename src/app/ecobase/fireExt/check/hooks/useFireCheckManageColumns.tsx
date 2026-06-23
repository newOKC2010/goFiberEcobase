import { FireCheckData } from '@/app/ecobase/fireExt/check/utils/types';
import { USER_ROLES } from '@/global/globalAuth';

const THAI_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

const formatThaiDate = (dateStr: string | null): string => {
  if (!dateStr) return '-';
  const [year, month, day] = dateStr.split('-').map(Number);
  return `${day} ${THAI_MONTHS[month - 1]} ${String(year + 543).slice(-2)}`;
};

const StatusBadge = ({ value, label }: { value: boolean | null; label: string }) => {
  if (value === null) return <span className="text-gray-400 text-xs font-bold">-</span>;
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${value ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
      {value ? 'ผ่าน' : 'ไม่ผ่าน'}
    </span>
  );
};

export const useFireCheckManageColumns = (
  onEdit: (item: FireCheckData) => void,
  onDelete: (item: FireCheckData) => void,
  userRole?: string
) => {
  const canDelete = userRole === USER_ROLES.ADMIN || userRole === USER_ROLES.SUPER_ADMIN;

  return [
    { key: 'extinguisher_code', label: 'รหัสถัง', render: (item: FireCheckData) => item.extinguisher_code || String(item.extinguisher_id) },
    { key: 'inspected_at', label: 'วันที่ตรวจ', render: (item: FireCheckData) => formatThaiDate(item.inspected_at) },
    { key: 'hose_ok', label: 'สายฉีด', render: (item: FireCheckData) => <StatusBadge value={item.hose_ok} label="สายฉีด" /> },
    { key: 'handle_ok', label: 'คันบังคับ', render: (item: FireCheckData) => <StatusBadge value={item.handle_ok} label="คันบังคับ" /> },
    { key: 'body_ok', label: 'ตัวถัง', render: (item: FireCheckData) => <StatusBadge value={item.body_ok} label="ตัวถัง" /> },
    { key: 'gauge_ok', label: 'เกจความดัน/น้ำหนัก', render: (item: FireCheckData) => <StatusBadge value={item.gauge_ok} label="เกจความดัน/น้ำหนัก" /> },
    { key: 'obstruction_ok', label: 'สิ่งกีดขวาง', render: (item: FireCheckData) => <StatusBadge value={item.obstruction_ok} label="สิ่งกีดขวาง" /> },
    {
      key: '_actions',
      label: 'จัดการ',
      render: (item: FireCheckData) => (
        <div className="flex items-center justify-center gap-1">
          <div className="group relative">
            <button onClick={() => onEdit(item)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer">
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 700" }}>edit</span>
            </button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">แก้ไข</div>
          </div>
          {canDelete && (
            <div className="group relative">
              <button onClick={() => onDelete(item)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 700" }}>delete</span>
              </button>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">ลบ</div>
            </div>
          )}
        </div>
      ),
    },
  ];
};
