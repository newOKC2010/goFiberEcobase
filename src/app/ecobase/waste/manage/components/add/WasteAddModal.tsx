'use client';

import { useState } from 'react';
import { Modal } from '@/components/modal/mainModal';
import HeaderFiltersDate from '@/components/dataPicker/headerFiltersDate';
import Dropdown from '@/components/dropdown/mainDropdown';
import { WasteAddRequest } from '@/app/ecobase/waste/manage/utils/types';

const WASTE_TYPE_OPTIONS = [
  { value: '1', label: 'ขยะทั่วไป' },
  { value: '2', label: 'ขยะรีไซเคิล' },
  { value: '3', label: 'ขยะอันตราย' },
  { value: '4', label: 'ขยะติดเชื้อ' },
];

interface WasteAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: WasteAddRequest) => Promise<void>;
  loading?: boolean;
}

interface FormState {
  waste_type_id: string;
  amount: string;
  record_date: string;
}

interface FormErrors {
  waste_type_id?: string;
  amount?: string;
  record_date?: string;
}

const initForm = (): FormState => ({
  waste_type_id: '',
  amount: '',
  record_date: '',
});

export default function WasteAddModal({ isOpen, onClose, onSubmit, loading }: WasteAddModalProps) {
  const [form, setForm] = useState<FormState>(initForm());
  const [errors, setErrors] = useState<FormErrors>({});

  const set = (key: keyof FormState, val: string) => {
    setForm(prev => ({ ...prev, [key]: val }));
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.waste_type_id) errs.waste_type_id = 'กรุณาเลือกประเภทขยะ';
    if (!form.amount) {
      errs.amount = 'กรุณากรอกปริมาณ';
    } else if (isNaN(Number(form.amount)) || Number(form.amount) <= 0) {
      errs.amount = 'ปริมาณต้องมากกว่า 0';
    } else if (!/^\d+(\.\d{1,2})?$/.test(form.amount)) {
      errs.amount = 'ทศนิยมได้ไม่เกิน 2 ตำแหน่ง';
    }
    if (!form.record_date) errs.record_date = 'กรุณาเลือกวันที่บันทึก';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    await onSubmit({
      waste_type_id: Number(form.waste_type_id),
      amount: Number(form.amount),
      record_date: form.record_date,
    });
    setForm(initForm());
    setErrors({});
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
      title={<span className="text-3xl font-bold">เพิ่มข้อมูลขยะ</span>}
      wrapperClassName="max-w-lg"
      contentClassName="p-4"
      icon={
        <span className="material-symbols-outlined text-emerald-500" style={{
          fontVariationSettings: "'wght' 700",
          fontSize: 'clamp(2rem, 5vw, 3rem)',
        }}>
          delete
        </span>
      }
    >
      <div className="space-y-3">

        {/* วันที่บันทึก */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            วันที่บันทึก <span className="text-red-500">*</span>
          </label>
          <HeaderFiltersDate
            selectedDate={form.record_date}
            onDateChange={val => set('record_date', val)}
          />
          {errors.record_date && (
            <p className="text-red-500 text-xs font-bold mt-1">{errors.record_date}</p>
          )}
        </div>

        {/* ประเภทขยะ */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            ประเภทขยะ <span className="text-red-500">*</span>
          </label>
          <Dropdown
            options={WASTE_TYPE_OPTIONS}
            value={form.waste_type_id}
            onChange={val => set('waste_type_id', val)}
            placeholder="เลือกประเภทขยะ"
            className={errors.waste_type_id ? 'ring-2 ring-red-400 rounded-lg' : ''}
            inModal
          />
          {errors.waste_type_id && (
            <p className="text-red-500 text-xs font-bold mt-1">{errors.waste_type_id}</p>
          )}
        </div>

        {/* ปริมาณ */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            ปริมาณ (กก.) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={form.amount}
            onChange={e => {
              const val = e.target.value;
              if (val === '' || /^\d*\.?\d{0,2}$/.test(val)) {
                set('amount', val);
              }
            }}
            placeholder="กรอกปริมาณขยะ"
            className={`w-full px-3 py-2 border rounded-lg text-sm font-bold text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-400 transition-all ${
              errors.amount ? 'border-red-400 ring-2 ring-red-400' : 'border-gray-300'
            }`}
          />
          {errors.amount && (
            <p className="text-red-500 text-xs font-bold mt-1">{errors.amount}</p>
          )}
        </div>

        {/* ปุ่ม */}
        <div className="flex justify-end pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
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
