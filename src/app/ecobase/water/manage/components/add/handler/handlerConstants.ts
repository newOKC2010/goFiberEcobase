export const STATUS_OPTIONS = [
  { value: '1', label: 'ปกติ', color: 'bg-green-500' },
  { value: '2', label: 'ผิดปกติ', color: 'bg-red-500' },
  { value: '3', label: 'ซ่อมบำรุง', color: 'bg-yellow-500' },
  { value: '4', label: 'ไม่ได้ใช้งาน', color: 'bg-purple-500' },
];

export const EQUIPMENT_FIELDS = [
  { field: 'treatment_system_status_id', label: 'ระบบบำบัด' },
  { field: 'water_pump_status_id', label: 'ปั๊มน้ำ' },
  { field: 'aerator_status_id', label: 'เครื่องเติมอากาศ' },
  { field: 'wastewater_mixer_status_id', label: 'เครื่องผสมน้ำเสีย' },
  { field: 'chemical_mixer_status_id', label: 'เครื่องผสมสารเคมี' },
  { field: 'sludge_pump_status_id', label: 'ปั๊มกากตะกอน' },
];

export const initForm = (): Record<string, string> => ({
  checked_date: '',
  checked_time: '',
  electricity_usage: '',
  water_usage: '',
  wastewater_inflow: '',
  wastewater_outflow: '',
  chemical_usage: '',
  treatment_system_status_id: '',
  water_pump_status_id: '',
  aerator_status_id: '',
  wastewater_mixer_status_id: '',
  chemical_mixer_status_id: '',
  sludge_pump_status_id: '',
  ph_value: '',
  sludge_removal: '',
  residual_chlorine: '',
});

export const numField = (val: string): number | null => (val === '' ? null : Number(val));
