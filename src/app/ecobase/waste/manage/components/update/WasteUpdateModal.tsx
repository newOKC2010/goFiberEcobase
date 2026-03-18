'use client';

import { useState, useEffect } from 'react';
import { Modal } from '@/components/modal/mainModal';
import { WasteData, WasteUpdateRequest } from '@/app/ecobase/waste/manage/utils/types';

interface WasteUpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (req: WasteUpdateRequest) => Promise<void>;
  data: WasteData | null;
  loading?: boolean;
}

const WASTE_TYPE_MAP: Record<string, string> = {
  general:     'ขยะทั่วไป',
  recycle:     'ขยะรีไซเคิล',
  hazardous:   'ขยะอันตราย',
  infectious:  'ขยะติดเชื้อ',
};

const WASTE_TYPE_BADGE: Record<string, string> = {
  'ขยะทั่วไป': 'bg-green-50 text-green-700 border border-green-200',
  'ขยะรีไซเคิล': 'bg-blue-50 text-blue-700 border border-blue-200',
  'ขยะอันตราย': 'bg-red-50 text-red-700 border border-red-200',
  'ขยะติดเชื้อ': 'bg-yellow-50 text-yellow-700 border border-yellow-200',
};

const THAI_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

const formatThaiDate = (dateStr: string): string => {
  if (!dateStr) return '-';
  const [year, month, day] = dateStr.split('-').map(Number);
  const thaiMonth = THAI_MONTHS[month - 1];
  const shortYear = String(year + 543).slice(-2);
  return `${day} ${thaiMonth} ${shortYear}`;
};

function validateAmount(val: string): string {
  if (!val) return 'กรุณากรอกปริมาณ';
  const n = parseFloat(val);
  if (isNaN(n) || n <= 0) return 'ปริมาณต้องมากกว่า 0';
  if (!/^\d+(\.\d{1,2})?$/.test(val)) return 'ทศนิยมไม่เกิน 2 ตำแหน่ง';
  return '';
}

export default function WasteUpdateModal({ isOpen, onClose, onSubmit, data, loading }: WasteUpdateModalProps) {
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen && data) {
      setAmount(String(data.amount));
      setError('');
    }
  }, [isOpen, data]);

  const handleSubmit = async () => {
    const err = validateAmount(amount);
    if (err) { setError(err); return; }
    if (!data) return;
    await onSubmit({ id: data.id, amount: parseFloat(amount) });
  };

  if (!data) return null;

  const wasteTypeLabel = data.waste_type
    ? WASTE_TYPE_MAP[data.waste_type] ?? data.waste_type
    : '-';

  const badgeClass = WASTE_TYPE_BADGE[wasteTypeLabel] ?? 'bg-gray-100 text-gray-600 border border-gray-200';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={<span className="text-3xl font-bold">แก้ไขข้อมูลขยะ</span>}
      wrapperClassName="max-w-md"
      contentClassName="p-4"
      icon={
        <span className="material-symbols-outlined text-blue-500" style={{
          fontVariationSettings: "'wght' 700",
          fontSize: 'clamp(2rem, 5vw, 3rem)',
        }}>
          edit
        </span>
      }
    >
      <div className="space-y-3">
        {/* ข้อมูล readonly */}
        <div className="bg-white rounded-lg p-3 border border-gray-200">
          <div className="grid grid-cols-3 gap-2 text-sm">
            <div>
              <p className="text-gray-500 font-bold mb-0.5">บันทึกโดย</p>
              <p className="text-gray-900 font-bold">{data.checked_by}</p>
            </div>
            <div>
              <p className="text-gray-500 font-bold mb-0.5">ประเภทขยะ</p>
              <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${badgeClass}`}>
                {wasteTypeLabel}
              </span>
            </div>
            <div>
              <p className="text-gray-500 font-bold mb-0.5">วันที่บันทึก</p>
              <p className="text-gray-900 font-bold">{formatThaiDate(data.record_date)}</p>
            </div>
          </div>
        </div>

        {/* ปริมาณ */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            ปริมาณ (กก.) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={amount}
            onChange={e => {
              const val = e.target.value;
              if (val === '' || /^\d*\.?\d{0,2}$/.test(val)) {
                setAmount(val);
                if (error) setError('');
              }
            }}
            placeholder="กรอกปริมาณขยะ"
            className={`w-full px-3 py-2 border rounded-lg text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all ${
              error ? 'border-red-400 ring-2 ring-red-400' : 'border-gray-300'
            }`}
          />
          {error && <p className="text-red-500 text-xs font-bold mt-1">{error}</p>}
        </div>

        {/* ปุ่ม */}
        <div className="flex justify-end pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'wght' 700" }}>
              {loading ? 'hourglass_empty' : 'save'}
            </span>
            {loading ? 'กำลังบันทึก...' : 'บันทึก'}
          </button>
        </div>
      </div>
    </Modal>
  );
}
