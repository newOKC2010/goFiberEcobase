import { EcobaseData } from '@/app/ecobase/water/manage/utils/types';
import { USER_ROLES } from '@/global/globalAuth';

export const useWaterManageColumns = (
  onView: (item: EcobaseData) => void,
  onEdit: (item: EcobaseData) => void,
  onDelete: (item: EcobaseData) => void,
  userRole?: string
) => {
  const canDelete = userRole === USER_ROLES.ADMIN || userRole === USER_ROLES.SUPER_ADMIN;
  return [
    { key: 'checked_by', label: 'บันทึกโดย' },
    { key: 'checked_date', label: 'วันที่' },
    { key: 'checked_time', label: 'เวลา' },
    {
      key: 'electricity_usage',
      label: 'ไฟฟ้า (kWh)',
      render: (item: EcobaseData) => (
        <span className="font-bold">
          {item.electricity_usage != null ? item.electricity_usage.toLocaleString('th-TH') : '-'}
        </span>
      ),
    },
    {
      key: 'water_usage',
      label: 'น้ำ (m³)',
      render: (item: EcobaseData) => (
        <span className="font-bold">
          {item.water_usage != null ? item.water_usage.toLocaleString('th-TH') : '-'}
        </span>
      ),
    },
    {
      key: 'wastewater_inflow',
      label: 'น้ำเสียเข้า (m³)',
      render: (item: EcobaseData) => (
        <span className="font-bold">
          {item.wastewater_inflow != null ? item.wastewater_inflow.toLocaleString('th-TH') : '-'}
        </span>
      ),
    },
    {
      key: 'wastewater_outflow',
      label: 'น้ำเสียออก (m³)',
      render: (item: EcobaseData) => (
        <span className="font-bold">
          {item.wastewater_outflow != null ? item.wastewater_outflow.toLocaleString('th-TH') : '-'}
        </span>
      ),
    },
    {
      key: 'chemical_usage',
      label: 'สารเคมี (kg)',
      render: (item: EcobaseData) => (
        <span className="font-bold">
          {item.chemical_usage != null ? item.chemical_usage.toLocaleString('th-TH') : '-'}
        </span>
      ),
    },
    {
      key: '_actions',
      label: 'จัดการ',
      render: (item: EcobaseData) => (
        <div className="flex items-center justify-center gap-1">
          <div className="group relative">
            <button
              onClick={() => onView(item)}
              className="p-1.5 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 700" }}>
                visibility
              </span>
            </button>
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">
              ดูรายละเอียดเพิ่มเติมที่เหลือ
            </div>
          </div>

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
