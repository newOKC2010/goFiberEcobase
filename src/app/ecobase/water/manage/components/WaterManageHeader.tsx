import DashboardFilters from '@/app/ecobase/water/dashboard/components/DashboardFilters';

interface WaterManageHeaderProps {
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
  onStartTimeChange: (value: string) => void;
  onEndTimeChange: (value: string) => void;
  onSearch: () => void;
  onClear: () => void;
  loading: boolean;
  hasSearched: boolean;
}

export default function WaterManageHeader({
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
}: WaterManageHeaderProps) {
  return (
    <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-4 sm:p-6 shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <span className="material-symbols-outlined text-emerald-500 text-4xl" style={{ fontVariationSettings: "'wght' 700" }}>
          water_drop
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">จัดการข้อมูลน้ำ</h1>
      </div>
      <DashboardFilters
        startDate={startDate}
        endDate={endDate}
        startTime={startTime}
        endTime={endTime}
        onStartDateChange={onStartDateChange}
        onEndDateChange={onEndDateChange}
        onStartTimeChange={onStartTimeChange}
        onEndTimeChange={onEndTimeChange}
        onSearch={onSearch}
        onClear={onClear}
        loading={loading}
        hasSearched={hasSearched}
      />
    </div>
  );
}
