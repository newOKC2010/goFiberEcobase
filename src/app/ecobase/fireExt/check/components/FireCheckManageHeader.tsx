import HeaderFiltersDate from '@/components/dataPicker/headerFiltersDate';

interface Props {
  startDate: string;
  endDate: string;
  onStartDateChange: (val: string) => void;
  onEndDateChange: (val: string) => void;
  onSearch: () => void;
  onClear: () => void;
  loading: boolean;
  hasSearched: boolean;
}

export default function FireCheckManageHeader({
  startDate, endDate, onStartDateChange, onEndDateChange, onSearch, onClear, loading, hasSearched,
}: Props) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5 space-y-4">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-orange-500 text-4xl" style={{ fontVariationSettings: "'wght' 700" }}>
          checklist
        </span>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">บันทึกการตรวจสอบถังดับเพลิง</h1>
          <p className="text-sm text-gray-500 font-bold mt-0.5">ประวัติการตรวจสอบทั้งหมด</p>
        </div>
      </div>
      <div>
        <p className="text-sm font-bold text-gray-700 mb-3">เลือกช่วงวันที่ที่ต้องการค้นหา</p>
        <div className="flex flex-col lg:flex-row items-end gap-2">
          <div className="flex flex-col sm:flex-row gap-1">
            <div className="w-75"><HeaderFiltersDate selectedDate={startDate} onDateChange={onStartDateChange} /></div>
            <div className="w-75"><HeaderFiltersDate selectedDate={endDate} onDateChange={onEndDateChange} /></div>
          </div>
          <button
            onClick={onSearch}
            disabled={loading}
            className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 whitespace-nowrap cursor-pointer text-sm"
          >
            <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'wght' 700" }}>search</span>
            ค้นหา
          </button>
          <button
            onClick={onClear}
            disabled={!hasSearched || loading}
            className="px-4 py-2.5 bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white font-bold rounded-lg transition-all duration-300 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 whitespace-nowrap cursor-pointer text-sm"
          >
            <span className="material-symbols-outlined text-base" style={{ fontVariationSettings: "'wght' 700" }}>refresh</span>
            ล้างข้อมูล
          </button>
        </div>
      </div>
    </div>
  );
}
