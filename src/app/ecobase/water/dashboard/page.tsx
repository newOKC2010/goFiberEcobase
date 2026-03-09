'use client';

import { useState, useEffect } from 'react';
import { showAlert } from '@/global/globalSwal';
import HeaderFiltersDate from '@/components/dataPicker/headerFiltersDate';
import ThaiTimePicker from '@/components/input/time/ThaiTimePicker';
import AverageCards from '@/app/ecobase/water/dashboard/components/AverageCards';
import MetricLineChart from '@/app/ecobase/water/dashboard/components/MetricLineChart';
import StatusDonutChart from '@/app/ecobase/water/dashboard/components/StatusDonutChart';
import { getAverageData, getSumData, getStatusData } from '@/app/ecobase/water/dashboard/service/servicesDashBoardWater';
import { AverageData, MonthlySumData, StatusPercentageData } from '@/app/ecobase/water/dashboard/utils/types';

export default function WaterDashboardPage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  
  const [averageData, setAverageData] = useState<AverageData | null>(null);
  const [sumData, setSumData] = useState<MonthlySumData[]>([]);
  const [statusData, setStatusData] = useState<StatusPercentageData | null>(null);
  
  const [loadingAverage, setLoadingAverage] = useState(true);
  const [loadingSum, setLoadingSum] = useState(true);
  const [loadingStatus, setLoadingStatus] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);

  const fetchData = async () => {
    try {
      const query: any = {};

      if (startDate) query.start_date = startDate;
      if (endDate) query.end_date = endDate;
      if (startTime) {
        query.start_time = startTime.includes(':') && startTime.split(':').length === 2 
          ? `${startTime}:00` 
          : startTime;
      }
      if (endTime) {
        query.end_time = endTime.includes(':') && endTime.split(':').length === 2 
          ? `${endTime}:00` 
          : endTime;
      }

      setLoadingAverage(true);
      setLoadingSum(true);
      setLoadingStatus(true);

      // รอ 3 วินาที
      await new Promise(resolve => setTimeout(resolve, 3000));

      const [avgRes, sumRes, statusRes] = await Promise.all([
        getAverageData(query),
        getSumData(query),
        getStatusData(query),
      ]);

      if (avgRes.success && avgRes.data) {
        setAverageData(avgRes.data);
      }

      if (sumRes.success && sumRes.data) {
        setSumData(sumRes.data);
      }

      if (statusRes.success && statusRes.data) {
        setStatusData(statusRes.data);
      }

      if (startDate || endDate || startTime || endTime) {
        setHasSearched(true);
      }

    } catch (error) {
      const message = error instanceof Error ? error.message : 'เกิดข้อผิดพลาด';
      showAlert('เกิดข้อผิดพลาด', message, 'error');
    } finally {
      setLoadingAverage(false);
      setLoadingSum(false);
      setLoadingStatus(false);
    }
  };

  const handleClearFilters = () => {
    setStartDate('');
    setEndDate('');
    setStartTime('');
    setEndTime('');
    setHasSearched(false);
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-lg animate-fade-in relative z-50">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-emerald-500 text-4xl" style={{ fontVariationSettings: "'wght' 700" }}>
              water_drop
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Dashboard ข้อมูลน้ำ</h1>
          </div>

          <div className="flex flex-col lg:flex-row items-end gap-3">
            <div className="flex-1 w-full">
              <HeaderFiltersDate
                selectedDate={startDate}
                onDateChange={setStartDate}
              />
            </div>

            <div className="flex-1 w-full">
              <HeaderFiltersDate
                selectedDate={endDate}
                onDateChange={setEndDate}
              />
            </div>

            <div className="flex-1 w-full space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">เวลาเริ่มต้น</label>
              <ThaiTimePicker value={startTime} onChange={setStartTime} />
            </div>
            
            <div className="flex-1 w-full space-y-2">
              <label className="text-sm font-bold text-gray-700 ml-1">เวลาสิ้นสุด</label>
              <ThaiTimePicker value={endTime} onChange={setEndTime} />
            </div>

            <button
              onClick={fetchData}
              disabled={loadingAverage || loadingSum || loadingStatus}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'wght' 700" }}>
                search
              </span>
              ค้นหา
            </button>

            <button
              onClick={handleClearFilters}
              disabled={!hasSearched || loadingAverage || loadingSum || loadingStatus}
              className="px-6 py-2.5 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'wght' 700" }}>
                refresh
              </span>
              ล้างข้อมูล
            </button>
          </div>
        </div>

        {/* Section 1: ค่าเฉลี่ย */}
        <div className="animate-fade-in delay-100">
          <div className="flex items-center gap-3 mb-4">
            <span className="material-symbols-outlined text-emerald-500 text-3xl" style={{ fontVariationSettings: "'wght' 700" }}>
              analytics
            </span>
            <h2 className="text-2xl font-bold text-gray-800">ค่าเฉลี่ย</h2>
          </div>
          <AverageCards data={averageData} loading={loadingAverage} />
        </div>

        {/* Section 2: ผลรวม */}
        <div className="animate-fade-in delay-200">
          <div className="flex items-center gap-3 mb-4">
            <span className="material-symbols-outlined text-teal-500 text-3xl" style={{ fontVariationSettings: "'wght' 700" }}>
              bar_chart
            </span>
            <h2 className="text-2xl font-bold text-gray-800">ผลรวมรายเดือน</h2>
          </div>
          
          {loadingSum ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white/60 backdrop-blur-xl rounded-2xl p-8 flex flex-col items-center justify-center gap-3 min-h-[200px]">
                  <div className="h-10 w-10 border-4 border-gray-200 border-t-teal-500 rounded-full animate-spin"></div>
                  <span className="text-sm font-bold text-gray-500">กำลังโหลดข้อมูลกราฟ...</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <MetricLineChart
                data={sumData}
                metricKey="electricity_usage_sum"
                title="การใช้ไฟฟ้า"
                unit="kWh"
                color="text-amber-500"
                icon="bolt"
                strokeColor="#f59e0b"
                fillColor="#fef3c7"
              />
              <MetricLineChart
                data={sumData}
                metricKey="water_usage_sum"
                title="การใช้น้ำ"
                unit="m³"
                color="text-emerald-500"
                icon="water_drop"
                strokeColor="#10b981"
                fillColor="#d1fae5"
              />
              <MetricLineChart
                data={sumData}
                metricKey="wastewater_inflow_sum"
                title="ปริมาณน้ำเสียเข้า"
                unit="m³"
                color="text-teal-500"
                icon="opacity"
                strokeColor="#14b8a6"
                fillColor="#ccfbf1"
              />
              <MetricLineChart
                data={sumData}
                metricKey="wastewater_outflow_sum"
                title="ปริมาณน้ำเสียออก"
                unit="m³"
                color="text-cyan-500"
                icon="water"
                strokeColor="#06b6d4"
                fillColor="#cffafe"
              />
              <MetricLineChart
                data={sumData}
                metricKey="chemical_usage_sum"
                title="การใช้สารเคมี"
                unit="kg"
                color="text-violet-500"
                icon="science"
                strokeColor="#8b5cf6"
                fillColor="#ede9fe"
              />
              <MetricLineChart
                data={sumData}
                metricKey="sludge_removal_sum"
                title="การกำจัดกากตะกอน"
                unit="kg"
                color="text-orange-500"
                icon="delete_sweep"
                strokeColor="#f97316"
                fillColor="#ffedd5"
              />
            </div>
          )}
        </div>

        {/* Section 3: สถานะอุปกรณ์ */}
        <div className="animate-fade-in delay-300">
          <div className="flex items-center gap-3 mb-4">
            <span className="material-symbols-outlined text-cyan-500 text-3xl" style={{ fontVariationSettings: "'wght' 700" }}>
              settings
            </span>
            <h2 className="text-2xl font-bold text-gray-800">สถานะอุปกรณ์</h2>
          </div>
          <StatusDonutChart data={statusData} loading={loadingStatus} />
        </div>
      </div>
    </div>
  );
}