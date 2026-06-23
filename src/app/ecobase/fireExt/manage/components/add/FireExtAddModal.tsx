'use client';

import { useState } from 'react';
import { Modal } from '@/components/modal/mainModal';
import HeaderFiltersDate from '@/components/dataPicker/headerFiltersDate';
import { FireExtAddRequest } from '@/app/ecobase/fireExt/manage/utils/types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FireExtAddRequest) => Promise<void>;
  loading?: boolean;
}

interface FormState {
  code: string;
  location: string;
  type: string;
  mfg_date: string;
  expire_date: string;
}

interface FormErrors {
  code?: string;
  expire_date?: string;
}

const initForm = (): FormState => ({ code: '', location: '', type: '', mfg_date: '', expire_date: '' });

export default function FireExtAddModal({ isOpen, onClose, onSubmit, loading }: Props) {
  const [form, setForm] = useState<FormState>(initForm());
  const [errors, setErrors] = useState<FormErrors>({});

  const set = (key: keyof FormState, val: string) => {
    setForm(prev => ({ ...prev, [key]: val }));
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.code.trim()) errs.code = 'กรุณากรอกรหัสถัง';
    if (form.mfg_date && form.expire_date && form.expire_date <= form.mfg_date)
      errs.expire_date = 'วันหมดอายุต้องมากกว่าวันผลิต';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    const req: FireExtAddRequest = { code: form.code.trim() };
    if (form.location) req.location = form.location;
    if (form.type) req.type = form.type;
    if (form.mfg_date) req.mfg_date = form.mfg_date;
    if (form.expire_date) req.expire_date = form.expire_date;
    try {
      await onSubmit(req);
      setForm(initForm());
      setErrors({});
    } catch (err) {
      // ถ้า error ไม่ clear form
    }
  };

  const handleClose = () => {
    setForm(initForm());
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={<span className="text-3xl font-bold">เพิ่มถังดับเพลิง</span>}
      wrapperClassName="max-w-lg"
      contentClassName="p-4"
      icon={
        <span className="material-symbols-outlined text-red-500" style={{ fontVariationSettings: "'wght' 700", fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          fire_extinguisher
        </span>
      }
    >
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">รหัสถัง <span className="text-red-500">*</span></label>
          <input
            type="text"
            value={form.code}
            onChange={e => set('code', e.target.value)}
            placeholder="เช่น FE-001"
            className={`w-full px-3 py-2 border rounded-lg text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all ${errors.code ? 'border-red-400 ring-2 ring-red-400' : 'border-gray-300'}`}
          />
          {errors.code && <p className="text-red-500 text-xs font-bold mt-1">{errors.code}</p>}
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">สถานที่ติดตั้ง</label>
          <input
            type="text"
            value={form.location}
            onChange={e => set('location', e.target.value)}
            placeholder="เช่น ชั้น 1 อาคาร A"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">ประเภท</label>
          <input
            type="text"
            value={form.type}
            onChange={e => set('type', e.target.value)}
            placeholder="เช่น CO2, ผงเคมีแห้ง"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-400 transition-all"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">วันที่ผลิต</label>
            <HeaderFiltersDate selectedDate={form.mfg_date} onDateChange={val => set('mfg_date', val)} />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">วันหมดอายุ</label>
            <HeaderFiltersDate selectedDate={form.expire_date} onDateChange={val => set('expire_date', val)} />
            {errors.expire_date && <p className="text-red-500 text-xs font-bold mt-1">{errors.expire_date}</p>}
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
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
