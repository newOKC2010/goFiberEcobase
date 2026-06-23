'use client';

import { useState, useEffect } from 'react';
import { Modal } from '@/components/modal/mainModal';
import HeaderFiltersDate from '@/components/dataPicker/headerFiltersDate';
import Dropdown from '@/components/dropdown/mainDropdown';
import { DropdownOption } from '@/components/dropdown/handler/TYPE';
import { FireCheckAddRequest } from '@/app/ecobase/fireExt/check/utils/types';
import { getFireExtViewsData } from '@/app/ecobase/fireExt/manage/service/serviceFireExtViews';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FireCheckAddRequest) => Promise<void>;
  loading?: boolean;
}

interface FormState {
  extinguisher_id: string;
  inspected_at: string;
  hose_ok: boolean;
  handle_ok: boolean;
  body_ok: boolean;
  gauge_ok: boolean;
  obstruction_ok: boolean;
}

interface FormErrors {
  extinguisher_id?: string;
  inspected_at?: string;
}

const initForm = (): FormState => ({
  extinguisher_id: '',
  inspected_at: '',
  hose_ok: true,
  handle_ok: true,
  body_ok: true,
  gauge_ok: true,
  obstruction_ok: true,
});

const CHECK_ITEMS: { key: keyof Omit<FormState, 'extinguisher_id' | 'inspected_at'>; label: string }[] = [
  { key: 'hose_ok', label: 'สายฉีด' },
  { key: 'handle_ok', label: 'คันบังคับ' },
  { key: 'body_ok', label: 'ตัวถัง' },
  { key: 'gauge_ok', label: 'เกจความดัน/น้ำหนัก' },
  { key: 'obstruction_ok', label: 'สิ่งกีดขวาง' },
];

export default function FireCheckAddModal({ isOpen, onClose, onSubmit, loading }: Props) {
  const [form, setForm] = useState<FormState>(initForm());
  const [errors, setErrors] = useState<FormErrors>({});
  const [fireExtOptions, setFireExtOptions] = useState<DropdownOption[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    getFireExtViewsData({ limit: 9999 }).then(res => {
      if (res.success && res.data) {
        setFireExtOptions(res.data.map(item => ({
          value: String(item.id),
          label: `${item.code}${item.location ? ` — ${item.location}` : ''}`,
        })));
      }
    }).catch(() => {});
  }, [isOpen]);

  const set = (key: keyof FormState, val: any) => {
    setForm(prev => ({ ...prev, [key]: val }));
    setErrors(prev => ({ ...prev, [key]: undefined }));
  };

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.extinguisher_id)
      errs.extinguisher_id = 'กรุณาเลือกถังดับเพลิง';
    if (!form.inspected_at) errs.inspected_at = 'กรุณาเลือกวันที่ตรวจ';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      await onSubmit({
        extinguisher_id: Number(form.extinguisher_id),
        inspected_at: form.inspected_at,
        hose_ok: form.hose_ok,
        handle_ok: form.handle_ok,
        body_ok: form.body_ok,
        gauge_ok: form.gauge_ok,
        obstruction_ok: form.obstruction_ok,
      });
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
      title={<span className="text-3xl font-bold">บันทึกการตรวจสอบ</span>}
      wrapperClassName="max-w-lg"
      contentClassName="p-4"
      icon={
        <span className="material-symbols-outlined text-orange-500" style={{ fontVariationSettings: "'wght' 700", fontSize: 'clamp(2rem, 5vw, 3rem)' }}>
          checklist
        </span>
      }
    >
      <div className="space-y-3">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">ถังดับเพลิง <span className="text-red-500">*</span></label>
          <Dropdown
            options={fireExtOptions}
            value={form.extinguisher_id}
            onChange={val => set('extinguisher_id', val)}
            placeholder="ค้นหาหรือเลือกถัง..."
            searchable
            inModal
            className={errors.extinguisher_id ? 'ring-2 ring-red-400 rounded-lg' : ''}
          />
          {errors.extinguisher_id && <p className="text-red-500 text-xs font-bold mt-1">{errors.extinguisher_id}</p>}
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">วันที่ตรวจ <span className="text-red-500">*</span></label>
          <HeaderFiltersDate selectedDate={form.inspected_at} onDateChange={val => set('inspected_at', val)} />
          {errors.inspected_at && <p className="text-red-500 text-xs font-bold mt-1">{errors.inspected_at}</p>}
        </div>

        <div>
          <p className="text-sm font-bold text-gray-700 mb-2">ผลการตรวจสอบ</p>
          <div className="bg-gray-50 rounded-lg p-3 space-y-2">
            {CHECK_ITEMS.map(item => (
              <label key={item.key} className="flex items-center gap-3 cursor-pointer">
                <div
                  onClick={() => set(item.key, !form[item.key])}
                  className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-colors cursor-pointer flex-shrink-0 ${
                    form[item.key] ? 'bg-green-500 border-green-500' : 'bg-red-100 border-red-400'
                  }`}
                >
                  {form[item.key] && (
                    <span className="material-symbols-outlined text-white text-sm" style={{ fontVariationSettings: "'wght' 700" }}>check</span>
                  )}
                </div>
                <span className="text-sm font-bold text-gray-700">{item.label}</span>
                <span className={`ml-auto text-xs font-bold ${form[item.key] ? 'text-green-600' : 'text-red-500'}`}>
                  {form[item.key] ? 'ผ่าน' : 'ไม่ผ่าน'}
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
            className="px-4 py-2 text-sm font-bold text-white bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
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
