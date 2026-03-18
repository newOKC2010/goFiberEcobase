'use client';

import { useEffect, useState } from 'react';
import { Modal } from '@/components/modal/mainModal';
import { getDailyData } from '@/app/ecobase/water/dashboard/service/servicesDashBoardWater';
import { DailyData } from '@/app/ecobase/water/dashboard/utils/types';

interface StatusDailyModalProps {
  isOpen: boolean;
  onClose: () => void;
  equipmentLabel: string;
  statusFieldKey: keyof DailyData;
  statusFilter?: string;
  startDate?: string;
  endDate?: string;
  startTime?: string;
  endTime?: string;
}

const MONTH_NAMES = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];

const STATUS_BADGE: Record<string, string> = {
  'ปกติ': 'bg-green-100 text-green-700',
  'ผิดปกติ': 'bg-red-100 text-red-700',
  'ซ่อมบำรุง': 'bg-amber-100 text-amber-700',
  'ไม่ได้ใช้งาน': 'bg-violet-100 text-violet-700',
};

export default function StatusDailyModal({
  isOpen, onClose, equipmentLabel, statusFieldKey, statusFilter,
  startDate, endDate, startTime, endTime,
}: StatusDailyModalProps) {
  const [data, setData] = useState<DailyData[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const fetch = async () => {
      setLoading(true);
      try {
        const res = await getDailyData({ start_date: startDate, end_date: endDate, start_time: startTime, end_time: endTime });
        let filtered = res.data || [];
        if (statusFilter) {
          if (statusFilter === 'ไม่มีข้อมูล') {
            filtered = filtered.filter(d => !d[statusFieldKey] || d[statusFieldKey] === null);
          } else {
            filtered = filtered.filter(d => d[statusFieldKey] === statusFilter);
          }
        }
        setData(filtered);
      } catch {
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [isOpen, startDate, endDate, startTime, endTime, statusFilter, statusFieldKey]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`สถานะ${equipmentLabel}${statusFilter ? ` — ${statusFilter}` : ''} — รายวัน`}
      wrapperClassName="max-w-xl"
    >
      {loading ? (
        <div className="flex justify-center items-center h-40 gap-3">
          <div className="h-8 w-8 border-4 border-gray-200 border-t-cyan-500 rounded-full animate-spin"></div>
          <span className="text-sm font-bold text-gray-500">กำลังโหลด...</span>
        </div>
      ) : data.length === 0 ? (
        <div className="flex justify-center items-center h-40 text-gray-400">
          <p className="font-bold">ไม่มีข้อมูลรายวัน</p>
        </div>
      ) : (
        <div className="overflow-auto max-h-[60vh]">
          <table className="w-full text-sm border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="text-left py-1.5 px-2 font-bold text-gray-600 text-xs border border-gray-300">วันที่</th>
                <th className="text-center py-1.5 px-2 font-bold text-cyan-600 text-xs border border-gray-300">สถานะ</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => {
                const status = row[statusFieldKey] as string | null;
                const badge = status ? (STATUS_BADGE[status] || 'bg-gray-100 text-gray-600') : '';
                const dayLabel = `${row.day} ${MONTH_NAMES[row.month - 1]} ${row.year + 543}`;
                return (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="py-1.5 px-2 font-bold text-gray-700 text-xs border border-gray-300">{dayLabel}</td>
                    <td className="py-1.5 px-2 text-center text-xs border border-gray-300">
                      {status ? (
                        <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${badge}`}>
                          {status}
                        </span>
                      ) : (
                        <span className="text-gray-300">-</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Modal>
  );
}
