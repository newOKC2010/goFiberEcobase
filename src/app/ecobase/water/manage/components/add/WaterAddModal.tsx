'use client';

import { Modal } from '@/components/modal/mainModal';
import ThaiTimePicker from '@/components/input/time/ThaiTimePicker';
import HeaderFiltersDate from '@/components/dataPicker/headerFiltersDate';
import Dropdown from '@/components/dropdown/mainDropdown';
import { AddRequest } from '@/app/ecobase/water/manage/utils/types';
import { useWaterAddForm } from '@/app/ecobase/water/manage/components/add/handler/handlerWaterAddForm';
import { STATUS_OPTIONS, EQUIPMENT_FIELDS } from '@/app/ecobase/water/manage/components/add/handler/handlerConstants';
import NumInput from '@/app/ecobase/water/manage/components/add/NumInput';

interface WaterAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: AddRequest) => Promise<void>;
  loading?: boolean;
}

export default function WaterAddModal({ isOpen, onClose, onSubmit, loading }: WaterAddModalProps) {
  const { form, errors, set, validate, buildPayload, reset } = useWaterAddForm();

  const handleSubmit = async () => {
    const { valid, firstErrorId } = validate();
    if (!valid) {
      if (firstErrorId) {
        const el = document.getElementById(firstErrorId);
        el?.focus();
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    await onSubmit(buildPayload());
    reset();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={<span className="text-3xl font-bold">เพิ่มข้อมูล</span>}
      wrapperClassName="max-w-lg"
      contentClassName="p-4 sm:p-5"
      icon={
        <span className="material-symbols-outlined text-emerald-500 text-3xl" style={{
          fontVariationSettings: "'wght' 700",
          fontSize: 'clamp(2rem, 5vw, 3rem)',
          transition: 'all 0.3s ease'
        }}>
          water_drop
        </span>
      }
    >
      <div className="space-y-3">
        {/* วันที่และเวลา — อยู่นอก scroll เพื่อให้ dropdown ไม่ถูกตัด */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 items-end">
          <div className="col-span-3">
            <HeaderFiltersDate
              selectedDate={form.checked_date}
              onDateChange={val => set('checked_date', val)}
            />
            {errors.checked_date && <p className="text-red-500 text-xs font-bold mt-0.5">{errors.checked_date}</p>}
          </div>
          <div className="col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-2">
              เวลา <span className="text-red-500">*</span>
            </label>
            <ThaiTimePicker
              value={form.checked_time}
              onChange={val => set('checked_time', val)}
              error={errors.checked_time}
              inModal
            />
          </div>
        </div>

        {/* ค่าวัด + สถานะอุปกรณ์ — scroll เฉพาะส่วนนี้ */}
        <div className="max-h-[50vh] overflow-y-auto pr-1 space-y-3">
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          {/* ซ้าย */}
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide border-b border-gray-200 pb-0.5">ค่าวัด</p>
            <NumInput id="electricity_usage" label="ไฟฟ้า (kWh)" value={form.electricity_usage} onChange={v => set('electricity_usage', v)} error={errors.electricity_usage} />
            <NumInput id="water_usage" label="น้ำ (m³)" value={form.water_usage} onChange={v => set('water_usage', v)} error={errors.water_usage} />
            <NumInput id="wastewater_inflow" label="น้ำเสียเข้า (m³)" value={form.wastewater_inflow} onChange={v => set('wastewater_inflow', v)} error={errors.wastewater_inflow} />
            <NumInput id="wastewater_outflow" label="น้ำเสียออก (m³)" value={form.wastewater_outflow} onChange={v => set('wastewater_outflow', v)} error={errors.wastewater_outflow} />
            <NumInput id="chemical_usage" label="สารเคมี (kg)" value={form.chemical_usage} onChange={v => set('chemical_usage', v)} error={errors.chemical_usage} />
            <NumInput id="ph_value" label="ค่า pH" value={form.ph_value} onChange={v => set('ph_value', v)} error={errors.ph_value} />
            <NumInput id="sludge_removal" label="กำจัดกากตะกอน (kg)" value={form.sludge_removal} onChange={v => set('sludge_removal', v)} error={errors.sludge_removal} />
            <NumInput id="residual_chlorine" label="คลอรีนตกค้าง (mg/L)" value={form.residual_chlorine} onChange={v => set('residual_chlorine', v)} error={errors.residual_chlorine} />
          </div>

          {/* ขวา */}
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wide border-b border-gray-200 pb-0.5">สถานะอุปกรณ์</p>
            {EQUIPMENT_FIELDS.map(({ field, label }) => (
              <div key={field}>
                <label className="block text-xs font-bold text-gray-600 mb-0.5">{label}</label>
                <Dropdown
                  options={STATUS_OPTIONS}
                  value={form[field]}
                  onChange={val => set(field, val)}
                  placeholder="เลือกสถานะ"
                  className={`text-xs ${errors[field] ? 'ring-2 ring-red-400 rounded-lg' : ''}`}
                  inModal
                />
                {errors[field] && <p className="text-red-500 text-xs font-bold mt-0.5">{errors[field]}</p>}
              </div>
            ))}
          </div>
        </div>

        {/* ปุ่ม */}
        <div className="flex justify-end pt-2 border-t border-gray-100">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'wght' 700" }}>
              {loading ? 'hourglass_empty' : 'save'}
            </span>
            {loading ? 'กำลังบันทึก...' : 'บันทึก'}
          </button>
        </div>
        </div>
      </div>
    </Modal>
  );
}
