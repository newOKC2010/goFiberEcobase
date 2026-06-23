'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Loading from '@/components/loading/mainLoading';

interface InspectionItem {
  id: number;
  inspected_at: string;
  hose_ok: boolean | null;
  handle_ok: boolean | null;
  body_ok: boolean | null;
  gauge_ok: boolean | null;
  obstruction_ok: boolean | null;
  inspector_id: number | null;
  created_at: string;
}

interface FireExtPublicData {
  id: number;
  code: string;
  location: string | null;
  type: string | null;
  mfg_date: string | null;
  expire_date: string | null;
  inspections: InspectionItem[];
}

const THAI_MONTHS = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];

const formatThaiDate = (dateStr: string | null): string => {
  if (!dateStr) return '-';
  const [year, month, day] = dateStr.split('-').map(Number);
  return `${day} ${THAI_MONTHS[month - 1]} ${year + 543}`;
};

const StatusBadge = ({ value, label }: { value: boolean | null; label: string }) => {
  if (value === null) return <span className="text-gray-400 text-xs font-bold">-</span>;
  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${value ? 'bg-green-500' : 'bg-red-500'}`}>
        <span className="material-symbols-outlined text-white" style={{ fontSize: '14px', fontVariationSettings: "'wght' 700" }}>
          {value ? 'check' : 'close'}
        </span>
      </div>
      <span className={`text-sm font-bold ${value ? 'text-green-700' : 'text-red-600'}`}>{label}</span>
    </div>
  );
};

export default function PublicFireExtPage() {
  const params = useParams();
  const code = params?.code as string;
  const [data, setData] = useState<FireExtPublicData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!code) return;
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/public/fire-ext/${code}`)
      .then(res => res.json())
      .then(result => {
        if (result.success && result.data) {
          setData(result.data);
        } else {
          setError(result.message || 'ไม่พบข้อมูล');
        }
      })
      .catch(() => setError('เกิดข้อผิดพลาดในการเชื่อมต่อ'))
      .finally(() => setLoading(false));
  }, [code]);

  if (loading) {
    return <Loading message="กำลังโหลดข้อมูลถัง" delay={30000} />;
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
          <span className="material-symbols-outlined text-red-500 text-6xl" style={{ fontVariationSettings: "'wght' 700" }}>error</span>
          <h1 className="text-2xl font-bold text-gray-800 mt-4">ไม่พบข้อมูล</h1>
          <p className="text-gray-500 mt-2 font-bold">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 p-4">
      <div className="max-w-2xl mx-auto py-6 space-y-5">

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-4">
            <div className="bg-red-100 p-4 rounded-xl flex-shrink-0">
              <span className="material-symbols-outlined text-red-500 text-5xl" style={{ fontVariationSettings: "'wght' 700" }}>
                fire_extinguisher
              </span>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-500">รหัสถังดับเพลิง</p>
              <h1 className="text-3xl font-bold text-red-500">{data.code}</h1>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-500" style={{ fontVariationSettings: "'wght' 700" }}>info</span>
            ข้อมูลถัง
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 font-bold mb-1">สถานที่ติดตั้ง</p>
              <p className="font-bold text-gray-800">{data.location || '-'}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 font-bold mb-1">ประเภท</p>
              <p className="font-bold text-gray-800">{data.type || '-'}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 font-bold mb-1">วันที่ผลิต</p>
              <p className="font-bold text-gray-800">{formatThaiDate(data.mfg_date)}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500 font-bold mb-1">วันหมดอายุ</p>
              <p className="font-bold text-gray-800">{formatThaiDate(data.expire_date)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-green-500" style={{ fontVariationSettings: "'wght' 700" }}>checklist</span>
            ประวัติการตรวจสอบ
            <span className="ml-auto bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded-full">
              {data.inspections.length} ครั้ง
            </span>
          </h2>
          {data.inspections.length === 0 ? (
            <p className="text-center text-gray-400 font-bold py-8">ยังไม่มีประวัติการตรวจสอบ</p>
          ) : (
            <div className="space-y-3">
              {data.inspections.map((item) => (
                <div key={item.id} className="border border-gray-100 rounded-xl p-4 border-l-4 border-l-orange-400">
                  <p className="font-bold text-gray-800 mb-3 text-sm">📅 {formatThaiDate(item.inspected_at)}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <StatusBadge value={item.hose_ok} label="สายฉีด" />
                    <StatusBadge value={item.handle_ok} label="คันบังคับ" />
                    <StatusBadge value={item.body_ok} label="ตัวถัง" />
                    <StatusBadge value={item.gauge_ok} label="เกจความดัน" />
                    <StatusBadge value={item.obstruction_ok} label="สิ่งกีดขวาง" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="text-center text-gray-400 text-xs font-bold">ระบบจัดการถังดับเพลิง — ECOBASE</p>
      </div>
    </div>
  );
}
