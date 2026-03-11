'use client';

import { useState } from 'react';
import { StatusPercentageData, StatusCount } from '@/app/ecobase/water/dashboard/utils/types';

interface StatusBarChartProps {
  data: StatusPercentageData | null;
  loading: boolean;
  onCardClick?: (equipmentKey: keyof StatusPercentageData, equipmentLabel: string) => void;
  onBarClick?: (equipmentKey: keyof StatusPercentageData, equipmentLabel: string, statusKey: keyof StatusCount, statusLabel: string) => void;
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
  { key: 'normal' as keyof StatusCount, label: 'ปกติ', shortLabel: 'ปกติ', color: '#86efac', darkColor: '#22c55e' },
  { key: 'abnormal' as keyof StatusCount, label: 'ผิดปกติ', shortLabel: 'ผิดปกติ', color: '#fca5a5', darkColor: '#ef4444' },
  { key: 'maintenance' as keyof StatusCount, label: 'ซ่อมบำรุง', shortLabel: 'ซ่อม', color: '#fcd34d', darkColor: '#f59e0b' },
  { key: 'not_in_use' as keyof StatusCount, label: 'ไม่ได้ใช้งาน', shortLabel: 'ไม่ใช้', color: '#c4b5fd', darkColor: '#8b5cf6' },
  { key: 'none' as keyof StatusCount, label: 'ไม่มีข้อมูล', shortLabel: 'ไม่มีข้อมูล', color: '#e5e7eb', darkColor: '#9ca3af' },
];

const SVG_W = 240;
const SVG_H = 130;
const PL = 8;
const PR = 8;
const PT = 10;
const PB = 30;
const CW = SVG_W - PL - PR;
const CH = SVG_H - PT - PB;
const NUM_BARS = STATUS_COLORS.length;
const BAR_W = Math.floor(CW / NUM_BARS) - 4;

const MiniBarChart = ({ statusData, maxValue, onBarClick }: { statusData: StatusCount; maxValue: number; onBarClick?: (statusKey: keyof StatusCount, statusLabel: string) => void }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const max = Math.max(maxValue, 1);
  const total = STATUS_COLORS.reduce((sum, s) => sum + (statusData[s.key] || 0), 0);

  return (
    <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} className="w-full overflow-visible">
      {STATUS_COLORS.map((status, i) => {
        const val = statusData[status.key] || 0;
        const barH = Math.max((val / max) * CH, val > 0 ? 2 : 0);
        const slotW = CW / NUM_BARS;
        const x = PL + i * slotW + (slotW - BAR_W) / 2;
        const y = PT + CH - barH;
        const isHovered = hoveredIdx === i;

        return (
          <g key={status.key}>
            <rect
              x={x} y={val === 0 ? PT + CH - 1 : y}
              width={BAR_W} height={val === 0 ? 1 : barH}
              fill={val > 0 ? status.color : '#f3f4f6'}
              opacity={isHovered ? 1 : 0.8}
              className="cursor-pointer transition-opacity duration-150"
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              onClick={(e) => { e.stopPropagation(); onBarClick?.(status.key, status.label); }}
            />
            {isHovered && val > 0 && (
              <g style={{ pointerEvents: 'none' }}>
                <rect
                  x={x - 12} y={Math.max(y - 18, -5)}
                  width={BAR_W + 24} height={14} rx={3}
                  fill="#1f2937"
                  filter="drop-shadow(0 2px 4px rgba(0,0,0,0.2))"
                />
                <text
                  x={x + BAR_W / 2} y={Math.max(y - 8, 6)}
                  textAnchor="middle" style={{ fontSize: 7, fontWeight: 700 }} fill="white"
                >
                  {total > 0 ? ((val / total) * 100).toFixed(2) : '0.00'}%
                </text>
              </g>
            )}
            <text
              x={x + BAR_W / 2} y={PT + CH + 14}
              textAnchor="middle" style={{ fontSize: 6, fontWeight: 700 }} fill={status.darkColor}
            >
              {status.shortLabel}
            </text>
          </g>
        );
      })}

      <line x1={PL} x2={PL + CW} y1={PT + CH} y2={PT + CH} stroke="#e5e7eb" strokeWidth="1" />
    </svg>
  );
};

export default function StatusBarChart({ data, loading, onCardClick, onBarClick }: StatusBarChartProps) {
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
        <div className="flex items-center justify-center h-64 text-gray-400">
          <p className="font-bold">ไม่มีข้อมูล</p>
        </div>
      </div>
    );
  }

  const globalMax = Math.max(
    ...STATUS_ITEMS.flatMap(item =>
      STATUS_COLORS.map(s => data[item.key]?.[s.key] || 0)
    ), 1
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in">
      {STATUS_ITEMS.map(item => {
        const statusData = data[item.key];
        if (!statusData) return null;

        return (
          <div
            key={item.key}
            className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-pointer"
            onClick={() => onCardClick?.(item.key, item.label)}
          >
            <div className="flex items-center gap-2 mb-3">
              <span
                className="material-symbols-outlined text-gray-500"
                style={{
                  fontVariationSettings: "'wght' 700",
                  fontSize: 'clamp(1.5rem, 5vw, 2rem)',
                  transition: 'all 0.3s ease'
                }}
              >
                {item.icon}
              </span>
              <p className="text-sm font-bold text-gray-700">{item.label}</p>
            </div>
            <MiniBarChart 
              statusData={statusData} 
              maxValue={globalMax}
              onBarClick={(statusKey, statusLabel) => onBarClick?.(item.key, item.label, statusKey, statusLabel)}
            />
          </div>
        );
      })}
    </div>
  );
}
