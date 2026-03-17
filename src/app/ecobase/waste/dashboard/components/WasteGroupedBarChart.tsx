'use client';

import { useState } from 'react';
import { WasteSumData } from '@/app/ecobase/waste/dashboard/utils/types';

const THAI_MONTHS = ['', 'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

const SERIES = [
  { key: 'waste_general_sum' as keyof WasteSumData, label: 'ขยะทั่วไป', color: '#4ade80' },
  { key: 'waste_recycle_sum' as keyof WasteSumData, label: 'ขยะรีไซเคิล', color: '#93c5fd' },
  { key: 'waste_danger_sum' as keyof WasteSumData, label: 'ขยะอันตราย', color: '#fca5a5' },
  { key: 'waste_inject_sum' as keyof WasteSumData, label: 'ขยะติดเชื้อ', color: '#facc15' },
];

const formatNum = (n: number) => n.toLocaleString('th-TH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const formatLabel = (v: number) => v >= 1_000_000 ? `${(v / 1_000_000).toFixed(1)}M` : v >= 1_000 ? `${(v / 1_000).toFixed(1)}k` : String(Math.round(v));

type HoveredBar = { bx: number; val: number; month: number; year: number; label: string; color: string } | null;

interface WasteGroupedBarChartProps {
  data: WasteSumData[];
  loading: boolean;
}

const BAR_W = 50;
const BAR_GAP = 4;
const GROUP_GAP = 40;

export default function WasteGroupedBarChart({ data, loading }: WasteGroupedBarChartProps) {
  const [hovered, setHovered] = useState<HoveredBar>(null);

  if (loading) {
    return (
      <div className="bg-white/60 backdrop-blur-xl rounded-2xl border border-gray-200 shadow-sm p-10 flex flex-col items-center justify-center gap-3 min-h-[260px]">
        <div className="h-10 w-10 border-4 border-gray-200 border-t-emerald-500 rounded-full animate-spin" />
        <span className="text-sm font-bold text-gray-500">กำลังโหลดข้อมูลกราฟ...</span>
      </div>
    );
  }

  const sorted = [...data].sort((a, b) => a.year !== b.year ? a.year - b.year : a.month - b.month);

  if (!sorted.length) {
    return (
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-10 flex flex-col items-center justify-center gap-3 min-h-[260px]">
        <span className="material-symbols-outlined text-gray-300 text-5xl">bar_chart</span>
        <p className="text-sm font-bold text-gray-400">ไม่พบข้อมูล</p>
      </div>
    );
  }

  const allVals = sorted.flatMap(d => SERIES.map(s => Number(d[s.key]) || 0));
  const maxVal = Math.max(...allVals, 1);

  const PL = 44, PR = 20, PT = 16, PB = 50;
  const CH = 160;
  const H = PT + CH + PB;
  const TW = 148, TH = 88;

  const groups = sorted.map(d => {
    const visible = SERIES.filter(s => Number(d[s.key]) > 0);
    const n = visible.length;
    const innerW = n > 0 ? n * BAR_W + (n - 1) * BAR_GAP : BAR_W;
    return { d, visible, innerW, gw: innerW + GROUP_GAP };
  });

  const groupXs: number[] = [];
  let startX = PL;
  for (const g of groups) { groupXs.push(startX); startX += g.gw; }
  const W = startX + PR;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 sm:p-7">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-emerald-500 text-2xl" style={{ fontVariationSettings: "'wght' 700" }}>
            stacked_bar_chart
          </span>
          <p className="font-bold text-base text-gray-700">ปริมาณขยะรายเดือน (ทุกประเภท)</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-x-5 gap-y-1.5 mb-4">
        {SERIES.map(s => (
          <div key={s.key as string} className="flex items-center gap-1.5">
            <span className="inline-block w-3 h-3 rounded-sm flex-shrink-0" style={{ backgroundColor: s.color }} />
            <span className="text-xs font-bold text-gray-500">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto">
        <svg width={W} height={H} style={{ display: 'block', overflow: 'visible' }}>
          <line x1={PL} y1={PT} x2={PL} y2={PT + CH} stroke="#d1d5db" strokeWidth={1.5} />
          {groups.map(({ innerW }, gi) => {
            const gx = groupXs[gi] + GROUP_GAP / 2 + innerW / 2;
            return <line key={gi} x1={gx} y1={PT} x2={gx} y2={PT + CH} stroke="#f3f4f6" strokeWidth={1} />;
          })}
          {[0, 0.25, 0.5, 0.75, 1].map((f, i) => {
            const y = PT + CH * (1 - f);
            return (
              <g key={i}>
                <line x1={PL} x2={W - PR} y1={y} y2={y}
                  stroke={i === 0 ? '#d1d5db' : '#f0f0f0'}
                  strokeWidth={i === 0 ? 1.5 : 1} />
                <text x={PL - 5} y={y + 4} textAnchor="end"
                  style={{ fontSize: 9, fontWeight: 700 }} fill="#9ca3af">
                  {formatLabel(maxVal * f)}
                </text>
              </g>
            );
          })}
          {groups.map(({ d, visible, innerW }, gi) => {
            const gx = groupXs[gi] + GROUP_GAP / 2;
            const labelCx = gx + innerW / 2;
            return (
              <g key={`${d.year}-${d.month}`}>
                {visible.map((s, vi) => {
                  const val = Number(d[s.key]) || 0;
                  const barH = (val / maxVal) * CH;
                  const bx = gx + vi * (BAR_W + BAR_GAP);
                  const by = PT + CH - barH;
                  const isHov = hovered?.bx === bx && hovered?.month === d.month && hovered?.year === d.year;
                  const dimmed = hovered && !isHov;
                  return (
                    <rect key={s.key as string}
                      x={bx} y={by}
                      width={BAR_W} height={Math.max(barH, 2)}
                      fill={s.color} rx={3}
                      opacity={dimmed ? 0.35 : isHov ? 1 : 0.85}
                      style={{ cursor: 'pointer', transition: 'opacity 0.12s' }}
                      onMouseEnter={() => setHovered({ bx, val, month: d.month, year: d.year, label: s.label, color: s.color })}
                      onMouseLeave={() => setHovered(null)}
                    />
                  );
                })}
                <text x={labelCx} y={PT + CH + 16} textAnchor="middle"
                  style={{ fontSize: 11, fontWeight: 700 }} fill="#6b7280">
                  {THAI_MONTHS[d.month]}
                </text>
                <text x={labelCx} y={PT + CH + 31} textAnchor="middle"
                  style={{ fontSize: 10, fontWeight: 700 }} fill="#9ca3af">
                  {d.year + 543}
                </text>
              </g>
            );
          })}
          {hovered && (() => {
            const tx = Math.min(Math.max(hovered.bx + BAR_W / 2 - TW / 2, 2), W - TW - 2);
            const barH = (hovered.val / maxVal) * CH;
            const bTop = PT + CH - barH;
            const ty = bTop - TH - 10 < PT ? bTop + 10 : bTop - TH - 10;
            return (
              <g style={{ pointerEvents: 'none' }}>
                <rect x={tx} y={ty} width={TW} height={TH} rx={8} fill="white"
                  stroke="#e5e7eb" strokeWidth={1}
                  style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.13))' }} />
                <rect x={tx + 10} y={ty + 14} width={10} height={10} rx={2}
                  fill={hovered.color} />
                <text x={tx + 26} y={ty + 23} style={{ fontSize: 11, fontWeight: 700 }} fill="#374151">
                  {hovered.label}
                </text>
                <text x={tx + TW / 2} y={ty + 46} textAnchor="middle"
                  style={{ fontSize: 12, fontWeight: 700 }} fill="#374151">
                  {THAI_MONTHS[hovered.month]} {hovered.year + 543}
                </text>
                <text x={tx + TW / 2} y={ty + 66} textAnchor="middle"
                  style={{ fontSize: 12, fontWeight: 600 }} fill="#6b7280">
                  {formatNum(hovered.val)} กก.
                </text>
              </g>
            );
          })()}
        </svg>
      </div>
    </div>
  );
}
