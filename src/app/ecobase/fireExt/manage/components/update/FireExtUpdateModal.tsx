'use client';

import { useState, useEffect } from 'react';
import { Modal } from '@/components/modal/mainModal';
import HeaderFiltersDate from '@/components/dataPicker/headerFiltersDate';
import { FireExtData, FireExtUpdateRequest } from '@/app/ecobase/fireExt/manage/utils/types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (req: FireExtUpdateRequest) => Promise<void>;
  data: FireExtData | null;
  loading?: boolean;
}

interface FormErrors {
  code?: string;
  expire_date?: string;
}

export default function FireExtUpdateModal({ isOpen, onClose, onSubmit, data, loading }: Props) {
  const [code, setCode] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');
  const [mfgDate, setMfgDate] = useState('');
  const [expireDate, setExpireDate] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    if (isOpen && data) {
      setCode(data.code);
      setLocation(data.location ?? '');
      setType(data.type ?? '');
      setMfgDate(data.mfg_date ?? '');
      setExpireDate(data.expire_date ?? '');
      setErrors({});
    }
  }, [isOpen, data]);

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!code.trim()) errs.code = 'กรุณากรอกรหัสถัง';
    if (mfgDate && expireDate && expireDate <= mfgDate)
      errs.expire_date = 'วันหมดอายุต้องมากกว่าวันผลิต';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate() || !data) return;
    const req: FireExtUpdateRequest = { id: data.id, code: code.trim() };
    if (location) req.location = location;
    if (type) req.type = type;
    if (mfgDate) req.mfg_date = mfgDate;
    if (expireDate) req.expire_date = expireDate;
    await onSubmit(req);
  };

  if (!data) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={<span className="text-3xl font-bold">แก้ไขถังดับเพลิง</span>}
      wrapperClassName="max-w-lg"
      contentClassName="p-4"
      icon={
        <span className="material-symbols-outlined text-blue-500" style={{ fontVariationSettings: "'wght' 700", fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          edit
        </span>
      }
    >
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">รหัสถัง <span className="text-red-500">*</span></label>
          <input
            type="text"
            value={code}
            onChange={e => { setCode(e.target.value); setErrors(p => ({ ...p, code: undefined })); }}
            className={`w-full px-3 py-2 border rounded-lg text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all ${errors.code ? 'border-red-400 ring-2 ring-red-400' : 'border-gray-300'}`}
          />
          {errors.code && <p className="text-red-500 text-xs font-bold mt-1">{errors.code}</p>}
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">สถานที่ติดตั้ง</label>
          <input
            type="text"
            value={location}
            onChange={e => setLocation(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">ประเภท</label>
          <input
            type="text"
            value={type}
            onChange={e => setType(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">วันที่ผลิต</label>
            <HeaderFiltersDate selectedDate={mfgDate} onDateChange={setMfgDate} />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">วันหมดอายุ</label>
            <HeaderFiltersDate selectedDate={expireDate} onDateChange={val => { setExpireDate(val); setErrors(p => ({ ...p, expire_date: undefined })); }} />
            {errors.expire_date && <p className="text-red-500 text-xs font-bold mt-1">{errors.expire_date}</p>}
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
