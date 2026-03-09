'use client';

import { StatusPercentageData, StatusCount } from '@/app/ecobase/water/dashboard/utils/types';

interface StatusDonutChartProps {
  data: StatusPercentageData | null;
  loading: boolean;
}

const STATUS_ITEMS = [
  { key: 'treatment_system' as keyof StatusPercentageData, label: 'ระบบบำบัด', icon: 'water_ec' },
  { key: 'water_pump' as keyof StatusPercentageData, label: 'ปั๊มน้ำ', icon: 'water_pump' },
  { key: 'aerator' as keyof StatusPercentageData, label: 'เครื่องเติมอากาศ', icon: 'air' },
  { key: 'wastewater_mixer' as keyof StatusPercentageData, label: 'เครื่องผสมน้ำเสีย', icon: 'blender' },
  { key: 'chemical_mixer' as keyof StatusPercentageData, label: 'เครื่องผสมสารเคมี', icon: 'labs' },
  { key: 'sludge_pump' as keyof StatusPercentageData, label: 'ปั๊มกากตะกอน', icon: 'valve' },
];

const STATUS_COLORS = [
  { key: 'normal', label: 'ปกติ', color: '#9ca3af', bg: 'bg-gray-100', text: 'text-gray-700' },
  { key: 'abnormal', label: 'ผิดปกติ', color: '#6b7280', bg: 'bg-gray-200', text: 'text-gray-800' },
  { key: 'maintenance', label: 'ซ่อมบำรุง', color: '#4b5563', bg: 'bg-gray-300', text: 'text-gray-900' },
  { key: 'not_in_use', label: 'ไม่ได้ใช้งาน', color: '#374151', bg: 'bg-gray-400', text: 'text-gray-900' },
  { key: 'none', label: 'ไม่มีข้อมูล', color: '#1f2937', bg: 'bg-gray-500', text: 'text-white' },
];

const DonutSegment = ({ statusData, index }: { statusData: StatusCount; index: number }) => {
  const total = Object.values(statusData).reduce((sum, val) => sum + (val || 0), 0);
  if (total === 0) {
    return (
      <div className="relative w-full h-full rounded-full border-8 border-gray-200"></div>
    );
  }

  let currentAngle = -90;
  const segments = STATUS_COLORS.map(status => {
    const value = statusData[status.key as keyof StatusCount] || 0;
    const percentage = (value / total) * 100;
    const angle = (percentage / 100) * 360;
    const startAngle = currentAngle;
    currentAngle += angle;
    
    return { ...status, percentage, startAngle, angle, value };
  }).filter(s => s.percentage > 0);

  return (
    <div className="relative w-full h-full animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="35" fill="none" stroke="#f3f4f6" strokeWidth="16" />
        {segments.map((segment, idx) => {
          const startRad = (segment.startAngle * Math.PI) / 180;
          const endRad = ((segment.startAngle + segment.angle) * Math.PI) / 180;
          const largeArc = segment.angle > 180 ? 1 : 0;
          
          const x1 = 50 + 35 * Math.cos(startRad);
          const y1 = 50 + 35 * Math.sin(startRad);
          const x2 = 50 + 35 * Math.cos(endRad);
          const y2 = 50 + 35 * Math.sin(endRad);

          const gradientId = `gradient-${index}-${idx}`;
          
          return (
            <g key={idx}>
              <path
                d={`M 50 50 L ${x1} ${y1} A 35 35 0 ${largeArc} 1 ${x2} ${y2} Z`}
                fill={segment.color}
                className="transition-opacity duration-300 hover:opacity-80"
              />
            </g>
          );
        })}
        <circle cx="50" cy="50" r="23" fill="white" />
        <text x="50" y="48" textAnchor="middle" className="text-xl font-bold fill-gray-800">{total}</text>
        <text x="50" y="56" textAnchor="middle" className="text-[6px] fill-gray-500 font-bold">รายการ</text>
      </svg>
    </div>
  );
};

export default function StatusDonutChart({ data, loading }: StatusDonutChartProps) {
  if (loading) {
    return (
      <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-8 flex flex-col items-center justify-center gap-3">
        <div className="h-10 w-10 border-4 border-gray-200 border-t-cyan-500 rounded-full animate-spin"></div>
        <span className="text-sm font-bold text-gray-500">กำลังโหลดข้อมูลสถานะอุปกรณ์...</span>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-4">สถานะอุปกรณ์</h3>
        <div className="flex items-center justify-center h-64 text-gray-400">
          <p>ไม่มีข้อมูล</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 animate-fade-in">
      <h3 className="text-xl font-bold text-gray-800 mb-6">สถานะอุปกรณ์</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {STATUS_ITEMS.map((item, idx) => {
          const statusData = data[item.key];
          return (
            <div key={item.key} className="flex flex-col items-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 mb-2">
                {statusData && <DonutSegment statusData={statusData} index={idx} />}
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-gray-500 text-sm" style={{ fontVariationSettings: "'wght' 700" }}>
                  {item.icon}
                </span>
                <p className="text-xs font-bold text-gray-700 text-center">{item.label}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-2 justify-center">
        {STATUS_COLORS.map(status => (
          <div key={status.key} className={`flex items-center gap-2 px-3 py-1 ${status.bg} rounded-full`}>
            <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: status.color }}></div>
            <span className={`text-xs font-bold ${status.text}`}>{status.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
