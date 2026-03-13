'use client';

import { useState, useEffect } from 'react';
import { showAlert } from '@/global/globalSwal';
import { PaginationData } from '@/components/pagination/handler/handlerPagination';
import WaterManageHeader from '@/app/ecobase/water/manage/components/WaterManageHeader';
import WaterManageTableSection from '@/app/ecobase/water/manage/components/WaterManageTableSection';
import ViewDetailModal from '@/app/ecobase/water/manage/components/views/ViewDetailModal';
import { getWaterViewsData } from '@/app/ecobase/water/manage/service/views/servicesWaterManage';
import { EcobaseData } from '@/app/ecobase/water/manage/utils/types';
import { validateSearchFilters } from '@/app/ecobase/water/manage/handler/handlerValidation';
import { useWaterManageColumns } from '@/app/ecobase/water/manage/hooks/useWaterManageColumns';
import { checkAuth, UserStaffInfo } from '@/global/globalAuth';
import WaterAddModal from '@/app/ecobase/water/manage/components/add/WaterAddModal';
import { addWaterData } from '@/app/ecobase/water/manage/service/add/servicesWaterManageAdd';
import { AddRequest } from '@/app/ecobase/water/manage/utils/types';

const LIMIT_OPTIONS: { value: string; label: string }[] = [
  { value: '5', label: '5 แถว' },
  { value: '10', label: '10 แถว' },
];

export default function WaterManageViewsPage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const [data, setData] = useState<EcobaseData[]>([]);
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(5);
  const [pagination, setPagination] = useState<PaginationData>({
    count: 0, total_count: 0, total_pages: 1, current_page: 1,
  });

  const [viewItem, setViewItem] = useState<EcobaseData | null>(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [user, setUser] = useState<UserStaffInfo | null>(null);

  type FilterOverride = { startDate?: string; endDate?: string; startTime?: string; endTime?: string };

  const fetchData = async (page = 1, customLimit?: number, override?: FilterOverride, skipDelay = false) => {
    setLoading(true);
    const sd = override?.startDate !== undefined ? override.startDate : startDate;
    const ed = override?.endDate !== undefined ? override.endDate : endDate;
    const st = override?.startTime !== undefined ? override.startTime : startTime;
    const et = override?.endTime !== undefined ? override.endTime : endTime;

    const q: Record<string, string | number> = { page, limit: customLimit ?? limit };
    if (sd) q.start_date = sd;
    if (ed) q.end_date = ed;
    if (st) q.start_time = st.includes(':') && st.split(':').length === 2 ? `${st}:00` : st;
    if (et) q.end_time = et.includes(':') && et.split(':').length === 2 ? `${et}:00` : et;

    try {
      const promises = [getWaterViewsData(q as any)];
      if (!skipDelay) {
        promises.push(new Promise(resolve => setTimeout(resolve, 3000)));
      }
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
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const validation = validateSearchFilters(startDate, endDate, startTime, endTime);
    
    if (!validation.isValid) {
      showAlert('ไม่สามารถค้นหาได้', validation.message || 'กรุณาตรวจสอบข้อมูลที่กรอก', 'warning');
      return;
    }

    setHasSearched(true);
    fetchData(1);
  };

  const handleClear = () => {
    setStartDate(''); setEndDate(''); setStartTime(''); setEndTime('');
    setHasSearched(false);
    fetchData(1, undefined, { startDate: '', endDate: '', startTime: '', endTime: '' });
  };

  const handleLimitChange = (newLimit: number) => {
    setLimit(newLimit);
    fetchData(1, newLimit, undefined, true);
  };

  const handleViewItem = (item: EcobaseData) => {
    setViewItem(item);
    setViewOpen(true);
  };

  const handleAddSubmit = async (data: AddRequest) => {
    setAddLoading(true);
    try {
      await addWaterData(data);
      showAlert('บันทึกข้อมูลสำเร็จ', 'เพิ่มข้อมูลน้ำเรียบร้อยแล้ว', 'success');
      setAddOpen(false);
      fetchData(1); // กลับไป page 1 หลัง submit สำเร็จ
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'เกิดข้อผิดพลาด';
      showAlert('บันทึกไม่สำเร็จ', msg, 'error');
    } finally {
      setAddLoading(false);
    }
  };

  const columns = useWaterManageColumns(handleViewItem, user?.role);

  useEffect(() => {
    const getUser = async () => {
      const auth = await checkAuth();
      if (auth.success && auth.user) {
        setUser(auth.user);
      }
    };
    getUser();
    fetchData(1);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <WaterManageHeader
          startDate={startDate}
          endDate={endDate}
          startTime={startTime}
          endTime={endTime}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          onStartTimeChange={setStartTime}
          onEndTimeChange={setEndTime}
          onSearch={handleSearch}
          onClear={handleClear}
          loading={loading}
          hasSearched={hasSearched}
        />

        <WaterManageTableSection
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

      <WaterAddModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onSubmit={handleAddSubmit}
        loading={addLoading}
      />

      <ViewDetailModal
        isOpen={viewOpen}
        onClose={() => setViewOpen(false)}
        data={viewItem}
      />
    </div>
  );
}