'use client';

import HeaderFiltersDate from '@/components/dataPicker/headerFiltersDate';
import ThaiTimePicker from '@/components/input/time/ThaiTimePicker';

interface DashboardFiltersProps {
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  onStartDateChange: (date: string) => void;
  onEndDateChange: (date: string) => void;
  onStartTimeChange: (time: string) => void;
  onEndTimeChange: (time: string) => void;
  onSearch: () => void;
  onClear: () => void;
  loading: boolean;
  hasSearched: boolean;
}

export default function DashboardFilters({
  startDate,
  endDate,
  startTime,
  endTime,
  onStartDateChange,
  onEndDateChange,
  onStartTimeChange,
  onEndTimeChange,
  onSearch,
  onClear,
  loading,
  hasSearched,
}: DashboardFiltersProps) {
  return (
    <div className="space-y-4">
      <p className="text-sm font-bold text-gray-700">เลือกช่วงวันที่หรือเวลาที่ต้องการ ค้นหา</p>
      <div className="flex flex-col lg:flex-row items-end gap-3">
      <div className="flex-[2] w-full">
        <HeaderFiltersDate
          selectedDate={startDate}
          onDateChange={onStartDateChange}
        />
      </div>

      <div className="flex-[2] w-full">
        <HeaderFiltersDate
          selectedDate={endDate}
          onDateChange={onEndDateChange}
        />
      </div>

      <div className="flex-[0.8] w-full space-y-2 group relative cursor-pointer">
        <label className="text-sm font-bold text-gray-700 ml-1">เวลาเริ่มต้น</label>
        <ThaiTimePicker value={startTime} onChange={onStartTimeChange} />
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">
          เลือกเวลาเริ่มต้นสำหรับค้นหาข้อมูล
        </div>
      </div>
      
      <div className="flex-[0.8] w-full space-y-2 group relative cursor-pointer">
        <label className="text-sm font-bold text-gray-700 ml-1">เวลาสิ้นสุด</label>
        <ThaiTimePicker value={endTime} onChange={onEndTimeChange} />
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">
          เลือกเวลาสิ้นสุดสำหรับค้นหาข้อมูล
        </div>
      </div>

      <div className="group relative">
        <button
          onClick={() => onSearch()}
          disabled={loading}
          className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'wght' 700" }}>
            search
          </span>
          ค้นหา
        </button>
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">
          ค้นหาข้อมูลตามเงื่อนไขที่เลือก
        </div>
      </div>

      <div className="group relative">
        <button
          onClick={onClear}
          disabled={!hasSearched || loading}
          className="px-6 py-2.5 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 whitespace-nowrap cursor-pointer"
        >
          <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'wght' 700" }}>
            refresh
          </span>
          ล้างข้อมูล
        </button>
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] font-bold">
          ล้างตัวกรองและโหลดข้อมูลใหม่
        </div>
      </div>
    </div>
    </div>
  );
}
