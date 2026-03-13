'use client';

import { Modal } from '@/components/modal/mainModal';
import Dropdown from '@/components/dropdown/mainDropdown';
import { EcobaseData, UpdateRequest } from '@/app/ecobase/water/manage/utils/types';
import { useWaterUpdateForm } from '@/app/ecobase/water/manage/components/update/handler/handlerWaterUpdateForm';
import { STATUS_OPTIONS, EQUIPMENT_FIELDS } from '@/app/ecobase/water/manage/components/add/handler/handlerConstants';
import NumInput from '@/app/ecobase/water/manage/components/add/NumInput';

interface WaterUpdateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: UpdateRequest) => Promise<void>;
  data: EcobaseData;
  loading?: boolean;
}

export default function WaterUpdateModal({ isOpen, onClose, onSubmit, data, loading }: WaterUpdateModalProps) {
  const { form, errors, set, validate, buildPayload } = useWaterUpdateForm(data);

  const handleSubmit = async () => {
    const { valid, firstErrorId } = validate();
    if (!valid) {
      if (firstErrorId) {
        const el = document.getElementById(`u_${firstErrorId}`);
        el?.focus();
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }
    await onSubmit(buildPayload());
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={<span className="text-3xl font-bold">แก้ไขข้อมูล</span>}
      wrapperClassName="max-w-lg"
      contentClassName="p-4 sm:p-5"
      icon={
        <span className="material-symbols-outlined text-blue-500 text-3xl" style={{
          fontVariationSettings: "'wght' 700",
          fontSize: 'clamp(2rem, 5vw, 3rem)',
        }}>
          edit
        </span>
      }
    >
      <div className="space-y-3">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-3 border border-blue-100">
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div>
              <p className="text-gray-500 font-bold mb-1">ผู้บันทึก</p>
              <p className="text-gray-900 font-bold">{data.checked_by}</p>
            </div>
            <div>
              <p className="text-gray-500 font-bold mb-1">วันที่</p>
              <p className="text-gray-900 font-bold">{data.checked_date}</p>
            </div>
            <div>
              <p className="text-gray-500 font-bold mb-1">เวลา</p>
              <p className="text-gray-900 font-bold">{data.checked_time}</p>
            </div>
          </div>
        </div>

        <div className="max-h-[50vh] overflow-y-auto pr-1 space-y-3">
          <div className="grid grid-cols-2 gap-x-3 gap-y-2">
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wide border-b border-gray-200 pb-0.5">ค่าวัด</p>
              <NumInput id="u_electricity_usage" label="ไฟฟ้า (kWh)" value={form.electricity_usage} onChange={v => set('electricity_usage', v)} error={errors.electricity_usage} />
              <NumInput id="u_water_usage" label="น้ำ (m³)" value={form.water_usage} onChange={v => set('water_usage', v)} error={errors.water_usage} />
              <NumInput id="u_wastewater_inflow" label="น้ำเสียเข้า (m³)" value={form.wastewater_inflow} onChange={v => set('wastewater_inflow', v)} error={errors.wastewater_inflow} />
              <NumInput id="u_wastewater_outflow" label="น้ำเสียออก (m³)" value={form.wastewater_outflow} onChange={v => set('wastewater_outflow', v)} error={errors.wastewater_outflow} />
              <NumInput id="u_chemical_usage" label="สารเคมี (kg)" value={form.chemical_usage} onChange={v => set('chemical_usage', v)} error={errors.chemical_usage} />
              <NumInput id="u_ph_value" label="ค่า pH" value={form.ph_value} onChange={v => set('ph_value', v)} error={errors.ph_value} />
              <NumInput id="u_sludge_removal" label="กำจัดกากตะกอน (kg)" value={form.sludge_removal} onChange={v => set('sludge_removal', v)} error={errors.sludge_removal} />
              <NumInput id="u_residual_chlorine" label="คลอรีนตกค้าง (mg/L)" value={form.residual_chlorine} onChange={v => set('residual_chlorine', v)} error={errors.residual_chlorine} />
            </div>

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

          <div className="flex justify-end pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 cursor-pointer"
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
