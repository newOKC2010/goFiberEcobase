'use client';

import { AverageData } from '@/app/ecobase/water/dashboard/utils/types';

interface AverageCardsProps {
  data: AverageData | null;
  loading: boolean;
}

const AVERAGE_ITEMS = [
  { 
    key: 'electricity_usage_avg' as keyof AverageData, 
    label: 'ไฟฟ้า', 
    icon: 'bolt',
    unit: 'kWh',
    color: 'text-amber-500'
  },
  { 
    key: 'water_usage_avg' as keyof AverageData, 
    label: 'น้ำใช้', 
    icon: 'water_drop',
    unit: 'm³',
    color: 'text-emerald-500'
  },
  { 
    key: 'wastewater_inflow_avg' as keyof AverageData, 
    label: 'น้ำเสียเข้า', 
    icon: 'opacity',
    unit: 'm³',
    color: 'text-teal-500'
  },
  { 
    key: 'wastewater_outflow_avg' as keyof AverageData, 
    label: 'น้ำเสียออก', 
    icon: 'water',
    unit: 'm³',
    color: 'text-cyan-500'
  },
  { 
    key: 'chemical_usage_avg' as keyof AverageData, 
    label: 'สารเคมี', 
    icon: 'science',
    unit: 'kg',
    color: 'text-violet-500'
  },
  { 
    key: 'ph_value_avg' as keyof AverageData, 
    label: 'ค่า pH', 
    icon: 'labs',
    unit: '',
    color: 'text-emerald-600'
  },
  { 
    key: 'sludge_removal_avg' as keyof AverageData, 
    label: 'กากตะกอน', 
    icon: 'delete_sweep',
    unit: 'kg',
    color: 'text-orange-500'
  },
  { 
    key: 'residual_chlorine_avg' as keyof AverageData, 
    label: 'คลอรีนคงเหลือ', 
    icon: 'bubble_chart',
    unit: 'mg/L',
    color: 'text-teal-600'
  },
];

export default function AverageCards({ data, loading }: AverageCardsProps) {
  if (loading) {
    return (
      <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-8 flex flex-col items-center justify-center gap-3">
        <div className="h-10 w-10 border-4 border-gray-200 border-t-emerald-500 rounded-full animate-spin"></div>
        <span className="text-sm font-bold text-gray-500">กำลังโหลดข้อมูลค่าเฉลี่ย...</span>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
      {AVERAGE_ITEMS.map((item, idx) => {
        const value = data?.[item.key];
        const displayValue = value !== null && value !== undefined 
          ? typeof value === 'number' ? value.toFixed(2) : '0.00'
          : '0.00';

        return (
          <div
            key={item.key}
            className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 hover:shadow-md transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            <span className={`material-symbols-outlined ${item.color} text-3xl mb-3 block`} style={{ fontVariationSettings: "'wght' 700" }}>
              {item.icon}
            </span>
            <p className="text-2xl font-bold text-gray-800 mb-1">
              {displayValue}
              {item.unit && <span className="text-sm ml-1 text-gray-500 font-bold">{item.unit}</span>}
            </p>
            <p className="text-xs text-gray-600 font-bold">{item.label}</p>
          </div>
        );
      })}
    </div>
  );
}
