import Table from '@/components/table/mainTable';
import Dropdown from '@/components/dropdown/mainDropdown';
import Pagination from '@/components/pagination/mainPagination';
import { PaginationData } from '@/components/pagination/handler/handlerPagination';
import { EcobaseData } from '@/app/ecobase/water/manage/utils/types';

interface WaterManageTableSectionProps {
  columns: any[];
  data: EcobaseData[];
  loading: boolean;
  limit: number;
  limitOptions: { value: string; label: string }[];
  pagination: PaginationData;
  onLimitChange: (limit: number) => void;
  onPageChange: (page: number) => void;
}

export default function WaterManageTableSection({
  columns,
  data,
  loading,
  limit,
  limitOptions,
  pagination,
  onLimitChange,
  onPageChange,
}: WaterManageTableSectionProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <p className="font-bold text-gray-700 text-sm">รายการข้อมูลน้ำ</p>
        <div className="flex items-center gap-2">
          <span className="font-bold text-gray-500 text-xs">แสดงต่อหน้า</span>
          <Dropdown
            options={limitOptions}
            value={String(limit)}
            onChange={(val) => onLimitChange(Number(val))}
            className="w-32"
          />
        </div>
      </div>

      <div className="p-4">
        <Table
          columns={columns}
          data={data}
          loading={loading}
          getItemId={(item) => item.id}
        />
      </div>

      <div className="px-4 pb-4">
        <Pagination
          paginationData={pagination}
          onPageChange={onPageChange}
          loading={loading}
        />
      </div>
    </div>
  );
}
