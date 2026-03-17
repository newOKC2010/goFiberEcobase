'use client';

import { useState, useEffect } from 'react';
import { showAlert } from '@/global/globalSwal';
import { PaginationData } from '@/components/pagination/handler/handlerPagination';
import { WasteData, WasteAddRequest } from '@/app/ecobase/waste/manage/utils/types';
import { getWasteViewsData } from '@/app/ecobase/waste/manage/service/servicesWasteManageViews';
import { addWasteData } from '@/app/ecobase/waste/manage/service/servicesWasteManageAdd';
import { validateWasteSearchFilters } from '@/app/ecobase/waste/manage/handler/handlerValidation';
import { useWasteManageColumns } from '@/app/ecobase/waste/manage/hooks/useWasteManageColumns';
import WasteManageHeader from '@/app/ecobase/waste/manage/components/WasteManageHeader';
import WasteManageTableSection from '@/app/ecobase/waste/manage/components/WasteManageTableSection';
import WasteAddModal from '@/app/ecobase/waste/manage/components/add/WasteAddModal';
import { checkAuth, UserStaffInfo } from '@/global/globalAuth';

const LIMIT_OPTIONS = [
  { value: '5', label: '5 แถว' },
  { value: '10', label: '10 แถว' },
];

export default function WasteManagePage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [data, setData] = useState<WasteData[]>([]);
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(5);
  const [pagination, setPagination] = useState<PaginationData>({
    count: 0, total_count: 0, total_pages: 1, current_page: 1,
  });
  const [user, setUser] = useState<UserStaffInfo | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [addLoading, setAddLoading] = useState(false);

  type FilterOverride = { startDate?: string; endDate?: string };

  const fetchData = async (page = 1, customLimit?: number, override?: FilterOverride, skipDelay = false) => {
    setLoading(true);
    const sd = override?.startDate !== undefined ? override.startDate : startDate;
    const ed = override?.endDate !== undefined ? override.endDate : endDate;

    const q: Record<string, string | number> = { page, limit: customLimit ?? limit };
    if (sd) q.start_date = sd;
    if (ed) q.end_date = ed;

    try {
      const promises: Promise<any>[] = [getWasteViewsData(q as any)];
      if (!skipDelay) promises.push(new Promise(r => setTimeout(r, 1500)));
      const [res] = await Promise.all(promises);
      if (res.success && res.data) {
        setData(res.data);
        setPagination({
          count: res.data.length,
          total_count: res.total_count ?? 0,
          total_pages: res.total_pages ?? 1,
          current_page: res.current_page ?? page,
        });
      } else {
        setData([]);
        setPagination({ count: 0, total_count: 0, total_pages: 1, current_page: 1 });
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'เกิดข้อผิดพลาด';
      if (!msg.includes('ไม่พบข้อมูล')) showAlert('เกิดข้อผิดพลาด', msg, 'error');
      setData([]);
      setPagination({ count: 0, total_count: 0, total_pages: 1, current_page: 1 });
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const v = validateWasteSearchFilters(startDate, endDate);
    if (!v.isValid) {
      showAlert('ไม่สามารถค้นหาได้', v.message, 'warning');
      return;
    }
    setHasSearched(true);
    fetchData(1);
  };

  const handleClear = () => {
    setStartDate(''); setEndDate('');
    setHasSearched(false);
    fetchData(1, undefined, { startDate: '', endDate: '' });
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    fetchData(1, newLimit, undefined, true);
  };

  const handleAddSubmit = async (req: WasteAddRequest) => {
    setAddLoading(true);
    try {
      await addWasteData(req);
      showAlert('บันทึกข้อมูลสำเร็จ', 'เพิ่มข้อมูลขยะเรียบร้อยแล้ว', 'success');
      setAddOpen(false);
      fetchData(1);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'เกิดข้อผิดพลาด';
      showAlert('บันทึกไม่สำเร็จ', msg, 'error');
    } finally {
      setAddLoading(false);
    }
  };

  const columns = useWasteManageColumns(
    (_item) => showAlert('แจ้งเตือน', 'ฟีเจอร์แก้ไขจะเพิ่มในเร็วๆ นี้', 'info'),
    (_item) => showAlert('แจ้งเตือน', 'ฟีเจอร์ลบจะเพิ่มในเร็วๆ นี้', 'info'),
    user?.role
  );

  useEffect(() => {
    const init = async () => {
      const auth = await checkAuth();
      if (auth.success && auth.user) setUser(auth.user);
      fetchData(1);
    };
    init();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <WasteManageHeader
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          onSearch={handleSearch}
          onClear={handleClear}
          loading={loading}
          hasSearched={hasSearched}
        />
        <WasteManageTableSection
          columns={columns}
          data={data}
          loading={loading}
          limit={limit}
          limitOptions={LIMIT_OPTIONS}
          pagination={pagination}
          onLimitChange={handleLimitChange}
          onPageChange={(page) => fetchData(page, undefined, undefined, true)}
          onAdd={() => setAddOpen(true)}
        />
      </div>

      <WasteAddModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onSubmit={handleAddSubmit}
        loading={addLoading}
      />
    </div>
  );
}
