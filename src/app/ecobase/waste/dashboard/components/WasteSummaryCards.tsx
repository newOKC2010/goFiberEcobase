'use client';

import { useState } from 'react';
import { WasteSumData } from '@/app/ecobase/waste/dashboard/utils/types';

const THAI_MONTHS = ['', 'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

const WASTE_TYPES = [
  { key: 'waste_general_sum' as keyof WasteSumData, label: 'ขยะทั่วไป', icon: 'delete', color: 'text-green-600', badge: 'bg-green-50 text-green-700', bar: '#4ade80' },
  { key: 'waste_recycle_sum' as keyof WasteSumData, label: 'ขยะรีไซเคิล', icon: 'recycling', color: 'text-blue-500', badge: 'bg-blue-50 text-blue-700', bar: '#93c5fd' },
  { key: 'waste_danger_sum' as keyof WasteSumData, label: 'ขยะอันตราย', icon: 'warning', color: 'text-red-500', badge: 'bg-red-50 text-red-700', bar: '#fca5a5' },
  { key: 'waste_inject_sum' as keyof WasteSumData, label: 'ขยะติดเชื้อ', icon: 'vaccines', color: 'text-yellow-500', badge: 'bg-yellow-50 text-yellow-700', bar: '#facc15' },
];

const formatNum = (n: number) => n.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const formatLabel = (v: number) => v >= 1_000_000 ? `${(v / 1_000_000).toFixed(1)}M` : v >= 1_000 ? `${(v / 1_000).toFixed(1)}k` : String(Math.round(v));

const SLOT_W = 76;

type HoveredBar = { i: number; val: number; month: number; year: number } | null;

const MiniBarChart = ({ data, dataKey, barColor }: { data: WasteSumData[]; dataKey: keyof WasteSumData; barColor: string }) => {
  const [hovered, setHovered] = useState<HoveredBar>(null);
  const sorted = [...data].sort((a, b) => a.year !== b.year ? a.year - b.year : a.month - b.month);
  const values = sorted.map(d => Number(d[dataKey]) || 0);
  const maxVal = Math.max(...values, 1);

  if (!sorted.length || values.every(v => v === 0)) {
    return (
      <div className="flex flex-col items-center justify-center h-28 gap-2">
        <span className="material-symbols-outlined text-gray-300 text-4xl">info</span>
        <p className="text-sm font-bold text-gray-400">ไม่พบข้อมูล</p>
      </div>
    );
  }

  const PL = 40, PR = 16, PT = 14, PB = 46;
  const CH = 130;
  const H = PT + CH + PB;
  const W = PL + sorted.length * SLOT_W + PR;
  const barW = 50;

  const TW = 118, TH = 50;

  return (
    <div className="overflow-x-auto">
      <svg width={W} height={H} style={{ display: 'block', overflow: 'visible' }}>
        <line x1={PL} y1={PT} x2={PL} y2={PT + CH} stroke="#d1d5db" strokeWidth={1.5} />
        {sorted.map((_, i) => {
          const vx = PL + (i + 1) * SLOT_W;
          return <line key={i} x1={vx} y1={PT} x2={vx} y2={PT + CH} stroke="#f3f4f6" strokeWidth={1} />;
        })}
        {[0, 0.5, 1].map((f, i) => {
          const y = PT + CH * (1 - f);
          return (
            <g key={i}>
              <line x1={PL} x2={W - PR} y1={y} y2={y}
                stroke={i === 0 ? '#d1d5db' : '#f0f0f0'}
                strokeWidth={i === 0 ? 1.5 : 1} />
              <text x={PL - 5} y={y + 4} textAnchor="end" style={{ fontSize: 9, fontWeight: 700 }} fill="#9ca3af">
                {formatLabel(maxVal * f)}
              </text>
            </g>
          );
        })}
        {sorted.map((d, i) => {
          const val = Number(d[dataKey]) || 0;
          const barH = Math.max((val / maxVal) * CH, val > 0 ? 3 : 0);
          const x = PL + i * SLOT_W + (SLOT_W - barW) / 2;
          const y = PT + CH - barH;
          return (
            <g key={`${d.year}-${d.month}`}>
              <rect x={x} y={val > 0 ? y : PT + CH - 1} width={barW} height={val > 0 ? barH : 1}
                fill={val > 0 ? barColor : '#f3f4f6'} rx={3}
                opacity={hovered && hovered.i !== i ? 0.45 : 0.9}
                style={{ cursor: 'pointer' }}
                onMouseEnter={() => setHovered({ i, val, month: d.month, year: d.year })}
                onMouseLeave={() => setHovered(null)} />
              <text x={x + barW / 2} y={PT + CH + 16} textAnchor="middle" style={{ fontSize: 11, fontWeight: 700 }} fill="#6b7280">
                {THAI_MONTHS[d.month]}
              </text>
              <text x={x + barW / 2} y={PT + CH + 31} textAnchor="middle" style={{ fontSize: 10, fontWeight: 700 }} fill="#9ca3af">
                {d.year + 543}
              </text>
            </g>
          );
        })}
        {hovered && (() => {
          const tx = Math.min(Math.max(PL + hovered.i * SLOT_W + SLOT_W / 2 - TW / 2, 2), W - TW - 2);
          const bTop = PT + CH - Math.max((hovered.val / maxVal) * CH, 3);
          const ty = bTop - TH - 10 < PT ? bTop + 8 : bTop - TH - 10;
          return (
            <g style={{ pointerEvents: 'none' }}>
              <rect x={tx} y={ty} width={TW} height={TH} rx={7} fill="white"
                stroke="#e5e7eb" strokeWidth={1}
                style={{ filter: 'drop-shadow(0 3px 10px rgba(0,0,0,0.13))' }} />
              <text x={tx + TW / 2} y={ty + 17} textAnchor="middle"
                style={{ fontSize: 11, fontWeight: 700 }} fill="#374151">
                {THAI_MONTHS[hovered.month]} {hovered.year + 543}
              </text>
              <text x={tx + TW / 2} y={ty + 35} textAnchor="middle"
                style={{ fontSize: 11, fontWeight: 600 }} fill="#6b7280">
                {formatNum(hovered.val)} กก.
              </text>
            </g>
          );
        })()}
      </svg>
    </div>
  );
};

interface WasteSummaryCardsProps {
  data: WasteSumData[];
  loading: boolean;
}

export default function WasteSummaryCards({ data, loading }: WasteSummaryCardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {WASTE_TYPES.map((_, i) => (
          <div key={i} className="bg-white/60 backdrop-blur-xl rounded-2xl p-8 flex flex-col items-center justify-center gap-3 min-h-[200px]">
            <div className="h-10 w-10 border-4 border-gray-200 border-t-emerald-500 rounded-full animate-spin" />
            <span className="text-sm font-bold text-gray-500">กำลังโหลดข้อมูลกราฟ...</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {WASTE_TYPES.map((type, idx) => {
        const total = data.reduce((sum, d) => sum + (Number(d[type.key]) || 0), 0);
        return (
          <div
            key={type.key as string}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-7 animate-fade-in"
            style={{ animationDelay: `${idx * 60}ms` }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className={`material-symbols-outlined ${type.color} text-2xl`} style={{ fontVariationSettings: "'wght' 700" }}>
                  {type.icon}
                </span>
                <p className={`font-bold text-base ${type.color}`}>{type.label}</p>
              </div>
              <span className={`text-sm font-bold px-2.5 py-1 rounded-full ${type.badge}`}>
                ปริมาณรวม: {formatNum(total)} กก.
              </span>
            </div>

            <MiniBarChart data={data} dataKey={type.key} barColor={type.bar} />
          </div>
        );
      })}
    </div>
  );
}
