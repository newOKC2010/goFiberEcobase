'use client';

import { useState, useEffect } from 'react';
import { showAlert } from '@/global/globalSwal';
import { WasteSumData } from '@/app/ecobase/waste/dashboard/utils/types';
import { getWasteSumData } from '@/app/ecobase/waste/dashboard/service/servicesDashboardWaste';
import WasteSummaryCards from '@/app/ecobase/waste/dashboard/components/WasteSummaryCards';
import WasteGroupedBarChart from '@/app/ecobase/waste/dashboard/components/WasteGroupedBarChart';
import HeaderFiltersDate from '@/components/dataPicker/headerFiltersDate';

export default function WasteDashboardPage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sumData, setSumData] = useState<WasteSumData[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchData = async (sd = startDate, ed = endDate) => {
    setLoading(true);
    try {
      const q = { ...(sd && { start_date: sd }), ...(ed && { end_date: ed }) };
      const [res] = await Promise.all([
        getWasteSumData(q),
        new Promise(r => setTimeout(r, 3000)),
      ]);
      setSumData(res.data ?? []);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'เกิดข้อผิดพลาด';
      if (!msg.includes('ไม่พบข้อมูล')) showAlert('เกิดข้อผิดพลาด', msg, 'error');
      setSumData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (!startDate && !endDate) {
      showAlert('ไม่สามารถค้นหาได้', 'กรุณาเลือกช่วงวันที่ก่อนค้นหา', 'warning');
      return;
    }
    if (!startDate) { showAlert('ไม่สามารถค้นหาได้', 'กรุณาเลือกวันเริ่มต้นด้วย', 'warning'); return; }
    if (!endDate) { showAlert('ไม่สามารถค้นหาได้', 'กรุณาเลือกวันสิ้นสุดด้วย', 'warning'); return; }
    if (new Date(startDate) > new Date(endDate)) {
      showAlert('ไม่สามารถค้นหาได้', 'วันเริ่มต้นต้องไม่มากกว่าวันสิ้นสุด', 'warning'); return;
    }
    setHasSearched(true);
    fetchData(startDate, endDate);
  };

  const handleClear = () => {
    setStartDate(''); setEndDate('');
    setHasSearched(false);
    fetchData('', '');
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-5">

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-emerald-500 text-4xl" style={{ fontVariationSettings: "'wght' 700" }}>
              delete
            </span>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Dashboard ข้อมูลขยะ</h1>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold text-gray-700 mb-3">เลือกช่วงวันที่ที่ต้องการค้นหา</p>
            <div className="flex flex-col lg:flex-row items-end gap-2">
              <div className="flex flex-col sm:flex-row gap-1">
                <div className="w-75">
                  <HeaderFiltersDate selectedDate={startDate} onDateChange={setStartDate} />
                </div>
                <div className="w-75">
                  <HeaderFiltersDate selectedDate={endDate} onDateChange={setEndDate} />
                </div>
              </div>
              <button
                onClick={handleSearch}
                disabled={loading}
                className="px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 whitespace-nowrap cursor-pointer text-sm"
              >
                <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'wght' 700" }}>search</span>
                ค้นหา
              </button>
              <button
                onClick={handleClear}
                disabled={!hasSearched || loading}
                className="px-4 py-2.5 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 whitespace-nowrap cursor-pointer text-sm"
              >
                <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'wght' 700" }}>refresh</span>
                ล้างข้อมูล
              </button>
            </div>
          </div>
        </div>

        <WasteSummaryCards data={sumData} loading={loading} />
        <WasteGroupedBarChart data={sumData} loading={loading} />

      </div>
    </div>
  );
}