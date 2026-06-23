'use client';

import { useState, useEffect } from 'react';
import { Modal } from '@/components/modal/mainModal';
import { FireCheckData, FireCheckUpdateRequest } from '@/app/ecobase/fireExt/check/utils/types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (req: FireCheckUpdateRequest) => Promise<void>;
  data: FireCheckData | null;
  loading?: boolean;
}

const CHECK_ITEMS: { key: 'hose_ok' | 'handle_ok' | 'body_ok' | 'gauge_ok' | 'obstruction_ok'; label: string }[] = [
  { key: 'hose_ok', label: 'สายฉีด' },
  { key: 'handle_ok', label: 'คันบังคับ' },
  { key: 'body_ok', label: 'ตัวถัง' },
  { key: 'gauge_ok', label: 'เกจความดัน/น้ำหนัก' },
  { key: 'obstruction_ok', label: 'สิ่งกีดขวาง' },
];

export default function FireCheckUpdateModal({ isOpen, onClose, onSubmit, data, loading }: Props) {
  const [checks, setChecks] = useState({ hose_ok: true, handle_ok: true, body_ok: true, gauge_ok: true, obstruction_ok: true });

  useEffect(() => {
    if (isOpen && data) {
      setChecks({
        hose_ok: data.hose_ok ?? true,
        handle_ok: data.handle_ok ?? true,
        body_ok: data.body_ok ?? true,
        gauge_ok: data.gauge_ok ?? true,
        obstruction_ok: data.obstruction_ok ?? true,
      });
    }
  }, [isOpen, data]);

  const handleSubmit = async () => {
    if (!data) return;
    await onSubmit({ id: data.id, ...checks });
  };

  if (!data) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={<span className="text-3xl font-bold">แก้ไขการตรวจสอบ</span>}
      wrapperClassName="max-w-lg"
      contentClassName="p-4"
      icon={
        <span className="material-symbols-outlined text-blue-500" style={{ fontVariationSettings: "'wght' 700", fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          edit
        </span>
      }
    >
      <div className="space-y-3">
        <div className="bg-gray-50 rounded-lg px-3 py-2 text-sm font-bold text-gray-600">
          รหัสถัง: <span className="text-gray-900">{data.extinguisher_code || String(data.extinguisher_id)}</span>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">วันที่ตรวจ</label>
          <div className="px-3 py-2 bg-gray-100 border border-gray-200 rounded-lg text-sm font-bold text-gray-700">
            {data.inspected_at}
          </div>
        </div>

        <div>
          <p className="text-sm font-bold text-gray-700 mb-2">ผลการตรวจสอบ</p>
          <div className="bg-gray-50 rounded-lg p-3 space-y-2">
            {CHECK_ITEMS.map(item => (
              <label key={item.key} className="flex items-center gap-3 cursor-pointer">
                <div
                  onClick={() => setChecks(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                  className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-colors cursor-pointer flex-shrink-0 ${
                    checks[item.key] ? 'bg-green-500 border-green-500' : 'bg-red-100 border-red-400'
                  }`}
                >
                  {checks[item.key] && (
                    <span className="material-symbols-outlined text-white text-sm" style={{ fontVariationSettings: "'wght' 700" }}>check</span>
                  )}
                </div>
                <span className="text-sm font-bold text-gray-700">{item.label}</span>
                <span className={`ml-auto text-xs font-bold ${checks[item.key] ? 'text-green-600' : 'text-red-500'}`}>
                  {checks[item.key] ? 'ผ่าน' : 'ไม่ผ่าน'}
                </span>
              </label>
            ))}
          </div>
        </div>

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
