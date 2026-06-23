'use client';

import { useState, useEffect } from 'react';
import { showAlert, showConfirm } from '@/global/globalSwal';
import { PaginationData } from '@/components/pagination/handler/handlerPagination';
import { FireCheckData, FireCheckAddRequest, FireCheckUpdateRequest } from '@/app/ecobase/fireExt/check/utils/types';
import { getFireCheckViewsData } from '@/app/ecobase/fireExt/check/service/serviceFireCheckViews';
import { addFireCheckData } from '@/app/ecobase/fireExt/check/service/serviceFireCheckAdd';
import { updateFireCheckData } from '@/app/ecobase/fireExt/check/service/serviceFireCheckUpdate';
import { deleteFireCheckData } from '@/app/ecobase/fireExt/check/service/serviceFireCheckDelete';
import { useFireCheckManageColumns } from '@/app/ecobase/fireExt/check/hooks/useFireCheckManageColumns';
import FireCheckManageHeader from '@/app/ecobase/fireExt/check/components/FireCheckManageHeader';
import FireCheckManageTableSection from '@/app/ecobase/fireExt/check/components/FireCheckManageTableSection';
import FireCheckAddModal from '@/app/ecobase/fireExt/check/components/add/FireCheckAddModal';
import FireCheckUpdateModal from '@/app/ecobase/fireExt/check/components/update/FireCheckUpdateModal';
import { checkAuth, UserStaffInfo } from '@/global/globalAuth';

const LIMIT_OPTIONS = [
  { value: '5', label: '5 แถว' },
  { value: '10', label: '10 แถว' },
];

export default function FireCheckManagePage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [data, setData] = useState<FireCheckData[]>([]);
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(5);
  const [pagination, setPagination] = useState<PaginationData>({
    count: 0, total_count: 0, total_pages: 1, current_page: 1,
  });
  const [user, setUser] = useState<UserStaffInfo | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [editItem, setEditItem] = useState<FireCheckData | null>(null);
  const [editLoading, setEditLoading] = useState(false);

  type FilterOverride = { startDate?: string; endDate?: string };

  const fetchData = async (page = 1, customLimit?: number, override?: FilterOverride, skipDelay = false) => {
    setLoading(true);
    const sd = override?.startDate !== undefined ? override.startDate : startDate;
    const ed = override?.endDate !== undefined ? override.endDate : endDate;

    try {
      const promises: Promise<any>[] = [getFireCheckViewsData({ page, limit: customLimit ?? limit, start_date: sd || undefined, end_date: ed || undefined })];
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
    if (startDate && endDate && endDate < startDate) {
      showAlert('ไม่สามารถค้นหาได้', 'วันที่สิ้นสุดต้องมากกว่าวันที่เริ่มต้น', 'warning');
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

  const handleAddSubmit = async (req: FireCheckAddRequest) => {
    setAddLoading(true);
    try {
      await addFireCheckData(req);
      showAlert('บันทึกสำเร็จ', 'บันทึกการตรวจสอบเรียบร้อยแล้ว', 'success');
      setAddOpen(false);
      fetchData(1);
    } catch (err) {
      showAlert('บันทึกไม่สำเร็จ', err instanceof Error ? err.message : 'เกิดข้อผิดพลาด', 'error');
      throw err;
    } finally {
      setAddLoading(false);
    }
  };

  const handleEditSubmit = async (req: FireCheckUpdateRequest) => {
    setEditLoading(true);
    try {
      await updateFireCheckData(req);
      showAlert('แก้ไขสำเร็จ', 'แก้ไขการตรวจสอบเรียบร้อยแล้ว', 'success');
      setEditItem(null);
      fetchData(pagination.current_page, undefined, undefined, true);
    } catch (err) {
      showAlert('แก้ไขไม่สำเร็จ', err instanceof Error ? err.message : 'เกิดข้อผิดพลาด', 'error');
      setEditItem(null);
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async (item: FireCheckData) => {
    const confirmed = await showConfirm(
      `ต้องการลบการตรวจสอบถัง ID ${item.extinguisher_id} วันที่ ${item.inspected_at} ใช่หรือไม่?`,
      {},
      { confirm: '#ef4444', cancel: '#6b7280' },
      { confirm: 'ลบ', cancel: 'ยกเลิก' }
    );
    if (!confirmed) return;

    const targetPage = pagination.count === 1 && pagination.current_page > 1
      ? pagination.current_page - 1
      : pagination.current_page;

    try {
      await deleteFireCheckData(item.id);
      showAlert('ลบสำเร็จ', 'ลบการตรวจสอบเรียบร้อยแล้ว', 'success');
      fetchData(targetPage, undefined, undefined, true);
    } catch (err) {
      showAlert('ลบไม่สำเร็จ', err instanceof Error ? err.message : 'เกิดข้อผิดพลาด', 'error');
      fetchData(targetPage, undefined, undefined, true);
    }
  };

  const columns = useFireCheckManageColumns(
    (item) => setEditItem(item),
    handleDelete,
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
        <FireCheckManageHeader
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
          onSearch={handleSearch}
          onClear={handleClear}
          loading={loading}
          hasSearched={hasSearched}
        />
        <FireCheckManageTableSection
          columns={columns}
          data={data}
          loading={loading}
          limit={limit}
          limitOptions={LIMIT_OPTIONS}
          pagination={pagination}
          onLimitChange={(newLimit) => { setLimit(newLimit); fetchData(1, newLimit, undefined, true); }}
          onPageChange={(page) => fetchData(page, undefined, undefined, true)}
          onAdd={() => setAddOpen(true)}
        />
      </div>

      <FireCheckAddModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onSubmit={handleAddSubmit}
        loading={addLoading}
      />

      <FireCheckUpdateModal
        isOpen={!!editItem}
        onClose={() => setEditItem(null)}
        onSubmit={handleEditSubmit}
        data={editItem}
        loading={editLoading}
      />
    </div>
  );
}
