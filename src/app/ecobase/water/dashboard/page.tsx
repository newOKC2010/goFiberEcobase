'use client';

import { useState, useEffect } from 'react';
import { showAlert } from '@/global/globalSwal';
import DashboardFilters from '@/app/ecobase/water/dashboard/components/DashboardFilters';
import SectionHeader from '@/app/ecobase/water/dashboard/components/SectionHeader';
import AverageCards from '@/app/ecobase/water/dashboard/components/AverageCards';
import LoadingCards from '@/app/ecobase/water/dashboard/components/LoadingCards';
import MetricChartsGrid from '@/app/ecobase/water/dashboard/components/MetricChartsGrid';
import StatusBarChart from '@/app/ecobase/water/dashboard/components/StatusBarChart';
import DailyDetailModal from '@/app/ecobase/water/dashboard/components/DailyDetailModal';
import StatusDailyModal from '@/app/ecobase/water/dashboard/components/StatusDailyModal';
import { getAverageData, getSumData, getStatusData } from '@/app/ecobase/water/dashboard/service/servicesDashBoardWater';
import { AverageData, MonthlySumData, StatusPercentageData, DailyData } from '@/app/ecobase/water/dashboard/utils/types';
import { validateSearchFilters } from '@/app/ecobase/water/dashboard/handler/handlerValidation';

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

  const [modalOpen, setModalOpen] = useState(false);
  const [modalYear, setModalYear] = useState(0);
  const [modalMonth, setModalMonth] = useState(0);
  const [modalMetricKey, setModalMetricKey] = useState<keyof MonthlySumData>('electricity_usage_sum');
  const [modalMetricTitle, setModalMetricTitle] = useState('');
  const [modalUnit, setModalUnit] = useState('');
  const [modalStrokeColor, setModalStrokeColor] = useState('');

  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [statusEquipmentLabel, setStatusEquipmentLabel] = useState('');
  const [statusFieldKey, setStatusFieldKey] = useState<keyof DailyData>('treatment_system_status_name');
  const [statusFilter, setStatusFilter] = useState<string | undefined>(undefined);

  const EQUIPMENT_STATUS_MAP: Record<string, keyof DailyData> = {
    'treatment_system': 'treatment_system_status_name',
    'water_pump': 'water_pump_status_name',
    'aerator': 'aerator_status_name',
    'wastewater_mixer': 'wastewater_mixer_status_name',
    'chemical_mixer': 'chemical_mixer_status_name',
    'sludge_pump': 'sludge_pump_status_name',
  };

  const handlePointClick = (year: number, month: number, metricKey: keyof MonthlySumData, metricTitle: string, unit: string, strokeColor: string) => {
    setModalYear(year);
    setModalMonth(month);
    setModalMetricKey(metricKey);
    setModalMetricTitle(metricTitle);
    setModalUnit(unit);
    setModalStrokeColor(strokeColor);
    setModalOpen(true);
  };

  const handleStatusCardClick = (equipmentKey: keyof StatusPercentageData, equipmentLabel: string) => {
    setStatusEquipmentLabel(equipmentLabel);
    setStatusFieldKey(EQUIPMENT_STATUS_MAP[equipmentKey]);
    setStatusFilter(undefined);
    setStatusModalOpen(true);
  };

  const handleStatusBarClick = (equipmentKey: keyof StatusPercentageData, equipmentLabel: string, statusKey: string, statusLabel: string) => {
    setStatusEquipmentLabel(equipmentLabel);
    setStatusFieldKey(EQUIPMENT_STATUS_MAP[equipmentKey]);
    setStatusFilter(statusLabel);
    setStatusModalOpen(true);
  };

  const fetchData = async (skipValidation = false) => {
    try {
      if (!skipValidation) {
        const validation = validateSearchFilters(startDate, endDate, startTime, endTime);
        
        if (!validation.isValid) {
          showAlert('ไม่สามารถค้นหาได้', validation.message || 'กรุณาตรวจสอบข้อมูลที่กรอก', 'warning');
          return;
        }
      }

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

  const handleClearFilters = async () => {
    setStartDate('');
    setEndDate('');
    setStartTime('');
    setEndTime('');
    setHasSearched(false);
    
    try {
      setLoadingAverage(true);
      setLoadingSum(true);
      setLoadingStatus(true);

      await new Promise(resolve => setTimeout(resolve, 3000));

      const [avgRes, sumRes, statusRes] = await Promise.all([
        getAverageData({}),
        getSumData({}),
        getStatusData({}),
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
    } catch (error) {
      const message = error instanceof Error ? error.message : 'เกิดข้อผิดพลาด';
      showAlert('เกิดข้อผิดพลาด', message, 'error');
    } finally {
      setLoadingAverage(false);
      setLoadingSum(false);
      setLoadingStatus(false);
    }
  };

  useEffect(() => {
    fetchData(true);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-lg animate-fade-in relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="material-symbols-outlined text-emerald-500 text-4xl" style={{ fontVariationSettings: "'wght' 700" }}>
              water_drop
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Dashboard ข้อมูลน้ำ</h1>
          </div>

          <DashboardFilters
            startDate={startDate}
            endDate={endDate}
            startTime={startTime}
            endTime={endTime}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
            onStartTimeChange={setStartTime}
            onEndTimeChange={setEndTime}
            onSearch={fetchData}
            onClear={handleClearFilters}
            loading={loadingAverage || loadingSum || loadingStatus}
            hasSearched={hasSearched}
          />
        </div>

        {/* Section 1: ค่าเฉลี่ย */}
        <div className="animate-fade-in delay-100">
          <SectionHeader icon="analytics" title="ค่าเฉลี่ย" iconColor="text-emerald-500" />
          <AverageCards data={averageData} loading={loadingAverage} />
        </div>

        {/* Section 2: ผลรวม */}
        <div className="animate-fade-in delay-200">
          <SectionHeader icon="bar_chart" title="ผลรวมรายเดือน" iconColor="text-teal-500" />
          {loadingSum ? <LoadingCards /> : <MetricChartsGrid data={sumData} onPointClick={handlePointClick} />}
        </div>

        {/* Section 3: สถานะอุปกรณ์ */}
        <div className="animate-fade-in delay-300">
          <SectionHeader icon="settings" title="สถานะอุปกรณ์" iconColor="text-cyan-500" />
          <StatusBarChart data={statusData} loading={loadingStatus} onCardClick={handleStatusCardClick} onBarClick={handleStatusBarClick} />
        </div>
      </div>

      <DailyDetailModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        year={modalYear}
        month={modalMonth}
        metricKey={modalMetricKey}
        metricTitle={modalMetricTitle}
        unit={modalUnit}
        strokeColor={modalStrokeColor}
        startDate={startDate}
        endDate={endDate}
        startTime={startTime}
        endTime={endTime}
      />

      <StatusDailyModal
        isOpen={statusModalOpen}
        onClose={() => setStatusModalOpen(false)}
        equipmentLabel={statusEquipmentLabel}
        statusFieldKey={statusFieldKey}
        statusFilter={statusFilter}
        startDate={startDate}
        endDate={endDate}
        startTime={startTime}
        endTime={endTime}
      />
    </div>
  );
}