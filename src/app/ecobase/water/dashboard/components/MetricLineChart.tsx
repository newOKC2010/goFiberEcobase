'use client';

import { useState } from 'react';
import { MonthlySumData } from '@/app/ecobase/water/dashboard/utils/types';

interface MetricLineChartProps {
  data: MonthlySumData[];
  metricKey: keyof MonthlySumData;
  title: string;
  unit: string;
  color: string;
  icon: string;
  strokeColor: string;
  fillColor: string;
  onPointClick?: (year: number, month: number) => void;
}

const MONTH_NAMES = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

interface TooltipState {
  clientX: number;
  clientY: number;
  value: number;
  label: string;
}

export default function MetricLineChart({ data, metricKey, title, unit, color, icon, strokeColor, fillColor, onPointClick }: MetricLineChartProps) {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  if (!data || data.length === 0) {
    return (
      <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className={`material-symbols-outlined ${color} text-2xl`} style={{ fontVariationSettings: "'wght' 700" }}>
            {icon}
          </span>
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        </div>
        <div className="flex items-center justify-center h-48 text-gray-400 font-bold">
          <p>ไม่มีข้อมูล</p>
        </div>
      </div>
    );
  }

  const values = data.map(item => {
    const val = item[metricKey];
    return typeof val === 'number' ? val : 0;
  });

  const maxValue = Math.max(...values, 1);
  const minValue = Math.min(...values, 0);
  const range = maxValue - minValue || 1;

  // กำหนดขนาดกราฟ
  const MIN_W = 600;
  const SVG_W = Math.max(MIN_W, data.length * 80);
  // CELL_W คำนวณจาก SVG_W จริงๆ เพื่อให้ตรงกับ labels
  const CELL_W = SVG_W / data.length;
  const SVG_H = 160;
  const VPAD = 12;
  const plotH = SVG_H - VPAD * 2;

  // x อยู่กึ่งกลาง cell — ตรงกับ labels
  const points = values.map((value, index) => {
    const x = (index + 0.5) * CELL_W;
    const y = VPAD + plotH - ((value - minValue) / range) * plotH;
    return { x, y, value };
  });

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${(data.length - 0.5) * CELL_W} ${SVG_H} L ${0.5 * CELL_W} ${SVG_H} Z`;

  return (
    <>
    {tooltip && (
      <div
        className="fixed z-[9999] pointer-events-none"
        style={{ left: tooltip.clientX, top: tooltip.clientY - 52, transform: 'translateX(-50%)' }}
      >
        <div
          className="bg-white shadow-lg rounded-lg px-3 py-1.5 text-sm font-bold text-gray-800 whitespace-nowrap"
          style={{ border: `1.5px solid ${strokeColor}` }}
        >
          <span style={{ color: strokeColor }}>{tooltip.label}</span>
          <span className="ml-2 text-gray-700">{tooltip.value.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {unit}</span>
        </div>
        <div className="flex justify-center">
          <div className="w-2 h-2 rotate-45 -mt-1" style={{ backgroundColor: strokeColor }}></div>
        </div>
      </div>
    )}
    <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 hover:shadow-md transition-all duration-300">
      <div className="flex items-center gap-2 mb-2">
        <span className={`material-symbols-outlined ${color} text-2xl`} style={{ fontVariationSettings: "'wght' 700" }}>
          {icon}
        </span>
        <h3 className="text-lg font-bold text-gray-800">{title}</h3>
      </div>

      <div className="overflow-x-auto overflow-y-hidden">
        <div style={{ width: `${Math.max(600, data.length * 80)}px` }}>
          <svg
            width={Math.max(600, data.length * 80)}
            height={160}
            viewBox={`0 0 ${Math.max(600, data.length * 80)} 160`}
          >
          {/* Grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const SVG_W = Math.max(600, data.length * 80);
            const y = 10 + ratio * 150;
            return (
              <line key={ratio} x1="0" y1={y} x2={SVG_W} y2={y} stroke="#e5e7eb" strokeWidth="0.5" />
            );
          })}

          {/* Area gradient */}
          <defs>
            <linearGradient id={`gradient-${metricKey}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.35" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* Area */}
          <path
            d={areaPath}
            fill={`url(#gradient-${metricKey})`}
          />

          {/* Line */}
          <path
            d={linePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Points */}
          {points.map((point, index) => {
            const monthNum = typeof data[index]?.month === 'number' ? data[index].month - 1 : 0;
            const yearBE = data[index]?.year ? data[index].year + 543 : '';
            const label = `${MONTH_NAMES[monthNum]} ${yearBE}`;
            return (
              <g key={index}>
                <circle cx={point.x} cy={point.y} r="10"
                  fill="transparent" className="cursor-pointer"
                  onMouseEnter={(e) => {
                    const rect = (e.currentTarget as Element).getBoundingClientRect();
                    setTooltip({ clientX: rect.left + rect.width / 2, clientY: rect.top, value: point.value, label });
                    setHoveredPoint(index);
                  }}
                  onMouseLeave={() => { setTooltip(null); setHoveredPoint(null); }}
                  onClick={() => { if (point.value > 0) onPointClick?.(data[index].year, data[index].month); }}
                />
                <circle cx={point.x} cy={point.y} r={hoveredPoint === index ? 5 : 3}
                  fill={strokeColor} stroke="white" strokeWidth="1.5"
                  className="transition-all pointer-events-none"
                />
              </g>
            );
          })}
        </svg>

        {/* X-axis labels */}
        <div className="flex mt-2" style={{ minWidth: `${Math.max(600, data.length * 80)}px` }}>
          {data.map((item, index) => {
            const monthNum = typeof item.month === 'number' ? item.month - 1 : 0;
            const yearBE = item.year ? item.year + 543 : '';
            return (
              <div key={index} className="flex-1 text-center min-w-[60px]">
                <div className="text-[11px] text-gray-500 font-bold">
                  {MONTH_NAMES[monthNum]}
                </div>
                <div className="text-[10px] text-gray-400 font-bold">
                  {yearBE}
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </div>

      {/* Value indicator */}
      <div className="mt-2 pt-2 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: strokeColor }}></div>
          <span className="text-xs text-gray-600 font-bold">{title} ({unit})</span>
        </div>
      </div>
    </div>
    </>
  );
}
