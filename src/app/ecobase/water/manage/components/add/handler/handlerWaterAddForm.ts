import { useState } from 'react';
import { AddRequest } from '@/app/ecobase/water/manage/utils/types';
import { initForm, numField } from '@/app/ecobase/water/manage/components/add/handler/handlerConstants';

export function useWaterAddForm() {
  const [form, setForm] = useState<Record<string, string>>(initForm());
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (key: string, val: string) => {
    setForm(prev => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const validate = (): { valid: boolean; firstErrorId: string | null } => {
    const e: Record<string, string> = {};
    if (!form.checked_date) e.checked_date = 'กรุณาเลือกวันที่';
    if (!form.checked_time) e.checked_time = 'กรุณาเลือกเวลา';
    ['electricity_usage','water_usage','wastewater_inflow','wastewater_outflow',
     'chemical_usage','ph_value','sludge_removal','residual_chlorine']
      .forEach(k => { if (form[k] === '') e[k] = 'กรุณากรอกข้อมูลให้ครบถ้วน (หากไม่มีค่าให้ใส่ 0)'; });
    ['treatment_system_status_id','water_pump_status_id','aerator_status_id',
     'wastewater_mixer_status_id','chemical_mixer_status_id','sludge_pump_status_id']
      .forEach(k => { if (!form[k]) e[k] = 'กรุณาเลือกสถานะ'; });
    setErrors(e);
    const firstKey = Object.keys(e)[0] ?? null;
    return { valid: !firstKey, firstErrorId: firstKey };
  };

  const buildPayload = (): AddRequest => ({
    checked_date: form.checked_date,
    checked_time: form.checked_time.split(':').length === 2 ? `${form.checked_time}:00` : form.checked_time,
    electricity_usage: numField(form.electricity_usage),
    water_usage: numField(form.water_usage),
    wastewater_inflow: numField(form.wastewater_inflow),
    wastewater_outflow: numField(form.wastewater_outflow),
    chemical_usage: numField(form.chemical_usage),
    treatment_system_status_id: form.treatment_system_status_id ? Number(form.treatment_system_status_id) : null,
    water_pump_status_id: form.water_pump_status_id ? Number(form.water_pump_status_id) : null,
    aerator_status_id: form.aerator_status_id ? Number(form.aerator_status_id) : null,
    wastewater_mixer_status_id: form.wastewater_mixer_status_id ? Number(form.wastewater_mixer_status_id) : null,
    chemical_mixer_status_id: form.chemical_mixer_status_id ? Number(form.chemical_mixer_status_id) : null,
    sludge_pump_status_id: form.sludge_pump_status_id ? Number(form.sludge_pump_status_id) : null,
    ph_value: numField(form.ph_value),
    sludge_removal: numField(form.sludge_removal),
    residual_chlorine: numField(form.residual_chlorine),
  });

  const reset = () => {
    setForm(initForm());
    setErrors({});
  };

  return { form, errors, set, validate, buildPayload, reset };
}
