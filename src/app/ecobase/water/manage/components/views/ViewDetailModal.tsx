'use client';

import { Modal } from '@/components/modal/mainModal';
import { EcobaseData } from '@/app/ecobase/water/manage/utils/types';

interface ViewDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: EcobaseData | null;
}

const STATUS_BADGE: Record<string, string> = {
  'ปกติ': 'bg-green-100 text-green-700',
  'ผิดปกติ': 'bg-red-100 text-red-700',
  'ซ่อมบำรุง': 'bg-amber-100 text-amber-700',
  'ไม่ได้ใช้งาน': 'bg-violet-100 text-violet-700',
};

const StatusBadge = ({ status }: { status: string | null }) => {
  if (!status) return <span className="font-bold text-gray-400 text-sm">-</span>;
  const cls = STATUS_BADGE[status] || 'bg-gray-100 text-gray-600';
  return <span className={`px-2 py-1 rounded-full font-bold text-sm ${cls}`}>{status}</span>;
};

const Row = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="flex justify-between items-start gap-2 py-2 border-b border-gray-100 last:border-0">
    <span className="font-bold text-gray-500 text-sm break-words">{label}</span>
    <span className="font-bold text-gray-800 text-sm text-right flex-shrink-0">{value ?? '-'}</span>
  </div>
);

export default function ViewDetailModal({ isOpen, onClose, data }: ViewDetailModalProps) {
  if (!data) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <>
          <div>รายละเอียดข้อมูลเพิ่มเติม</div>
          <div className="text-lg mt-1">{data.checked_date}</div>
        </>
      }
      wrapperClassName="max-w-2xl"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
        {/* คอลัมน์ซ้าย: ค่าวัด */}
        <div>
          <p className="font-bold text-gray-700 text-sm mb-2 uppercase tracking-wide border-b border-gray-200 pb-1">ค่าวัด</p>
          <Row label="pH" value={data.ph_value != null ? data.ph_value.toFixed(2) : '-'} />
          <Row label="คลอรีนตกค้าง (mg/L)" value={data.residual_chlorine != null ? data.residual_chlorine.toFixed(2) : '-'} />
          <Row label="กำจัดกากตะกอน (kg)" value={data.sludge_removal != null ? data.sludge_removal.toFixed(2) : '-'} />
        </div>

        {/* คอลัมน์ขวา: สถานะอุปกรณ์ */}
        <div>
          <p className="font-bold text-gray-700 text-sm mb-2 uppercase tracking-wide border-b border-gray-200 pb-1">สถานะอุปกรณ์</p>
          <Row label="ระบบบำบัด" value={<StatusBadge status={data.treatment_system_status} />} />
          <Row label="ปั๊มน้ำ" value={<StatusBadge status={data.water_pump_status} />} />
          <Row label="เครื่องเติมอากาศ" value={<StatusBadge status={data.aerator_status} />} />
          <Row label="เครื่องผสมน้ำเสีย" value={<StatusBadge status={data.wastewater_mixer_status} />} />
          <Row label="เครื่องผสมสารเคมี" value={<StatusBadge status={data.chemical_mixer_status} />} />
          <Row label="ปั๊มกากตะกอน" value={<StatusBadge status={data.sludge_pump_status} />} />
        </div>

        {/* แถวล่าง: metadata */}
        <div className="sm:col-span-2 mt-3">
          <p className="font-bold text-gray-700 text-sm mb-2 uppercase tracking-wide border-b border-gray-200 pb-1">ข้อมูลระบบ</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            <Row label="บันทึกโดย" value={data.checked_by} />
            <Row label="เวลาบันทึก" value={data.checked_time} />
          </div>
        </div>
      </div>
    </Modal>
  );
}
