import { useState, useEffect } from 'react';
import { EcobaseData, UpdateRequest } from '@/app/ecobase/water/manage/utils/types';
import { STATUS_OPTIONS } from '@/app/ecobase/water/manage/components/add/handler/handlerConstants';

const numField = (val: string): number | null => (val === '' ? null : Number(val));

const statusNameToId = (name: string | null): string => {
  if (!name) return '';
  return STATUS_OPTIONS.find(o => o.label === name)?.value ?? '';
};

const initFromData = (data: EcobaseData): Record<string, string> => ({
  electricity_usage: data.electricity_usage != null ? String(data.electricity_usage) : '',
  water_usage: data.water_usage != null ? String(data.water_usage) : '',
  wastewater_inflow: data.wastewater_inflow != null ? String(data.wastewater_inflow) : '',
  wastewater_outflow: data.wastewater_outflow != null ? String(data.wastewater_outflow) : '',
  chemical_usage: data.chemical_usage != null ? String(data.chemical_usage) : '',
  treatment_system_status_id: statusNameToId(data.treatment_system_status),
  water_pump_status_id: statusNameToId(data.water_pump_status),
  aerator_status_id: statusNameToId(data.aerator_status),
  wastewater_mixer_status_id: statusNameToId(data.wastewater_mixer_status),
  chemical_mixer_status_id: statusNameToId(data.chemical_mixer_status),
  sludge_pump_status_id: statusNameToId(data.sludge_pump_status),
  ph_value: data.ph_value != null ? String(data.ph_value) : '',
  sludge_removal: data.sludge_removal != null ? String(data.sludge_removal) : '',
  residual_chlorine: data.residual_chlorine != null ? String(data.residual_chlorine) : '',
});

export function useWaterUpdateForm(data: EcobaseData) {
  const [form, setForm] = useState<Record<string, string>>(initFromData(data));
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setForm(initFromData(data));
    setErrors({});
  }, [data.id]);

  const set = (key: string, val: string) => {
    setForm(prev => ({ ...prev, [key]: val }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const validate = (): { valid: boolean; firstErrorId: string | null } => {
    const e: Record<string, string> = {};
    const numFields = [
      'electricity_usage', 'water_usage', 'wastewater_inflow', 'wastewater_outflow',
      'chemical_usage', 'ph_value', 'sludge_removal', 'residual_chlorine'
    ];
    
    numFields.forEach(field => {
      if (form[field] === '') {
        e[field] = 'กรุณากรอกข้อมูลให้ครบถ้วน (หากไม่มีค่าให้ใส่ 0)';
      }
    });

    setErrors(e);
    const firstKey = Object.keys(e)[0] ?? null;
    return { valid: !firstKey, firstErrorId: firstKey };
  };

  const buildPayload = (): UpdateRequest => ({
    id: data.id,
    electricity_usage: numField(form.electricity_usage),
    water_usage: numField(form.water_usage),
    wastewater_inflow: numField(form.wastewater_inflow),
    wastewater_outflow: numField(form.wastewater_outflow),
    chemical_usage: numField(form.chemical_usage),
    treatment_system_status_id: numField(form.treatment_system_status_id),
    water_pump_status_id: numField(form.water_pump_status_id),
    aerator_status_id: numField(form.aerator_status_id),
    wastewater_mixer_status_id: numField(form.wastewater_mixer_status_id),
    chemical_mixer_status_id: numField(form.chemical_mixer_status_id),
    sludge_pump_status_id: numField(form.sludge_pump_status_id),
    ph_value: numField(form.ph_value),
    sludge_removal: numField(form.sludge_removal),
    residual_chlorine: numField(form.residual_chlorine),
  });

  return { form, errors, set, validate, buildPayload };
}
