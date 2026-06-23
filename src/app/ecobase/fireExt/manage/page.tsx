'use client';

import { useState, useEffect } from 'react';
import { showAlert, showConfirm } from '@/global/globalSwal';
import { PaginationData } from '@/components/pagination/handler/handlerPagination';
import { FireExtData, FireExtAddRequest, FireExtUpdateRequest } from '@/app/ecobase/fireExt/manage/utils/types';
import { getFireExtViewsData } from '@/app/ecobase/fireExt/manage/service/serviceFireExtViews';
import { addFireExtData } from '@/app/ecobase/fireExt/manage/service/serviceFireExtAdd';
import { updateFireExtData } from '@/app/ecobase/fireExt/manage/service/serviceFireExtUpdate';
import { deleteFireExtData } from '@/app/ecobase/fireExt/manage/service/serviceFireExtDelete';
import { useFireExtManageColumns } from '@/app/ecobase/fireExt/manage/hooks/useFireExtManageColumns';
import FireExtManageHeader from '@/app/ecobase/fireExt/manage/components/FireExtManageHeader';
import FireExtManageTableSection from '@/app/ecobase/fireExt/manage/components/FireExtManageTableSection';
import FireExtAddModal from '@/app/ecobase/fireExt/manage/components/add/FireExtAddModal';
import FireExtUpdateModal from '@/app/ecobase/fireExt/manage/components/update/FireExtUpdateModal';
import { checkAuth, UserStaffInfo } from '@/global/globalAuth';
import { API_BASE_URL, API_ENDPOINTS } from '@/global/globalApi';

const LIMIT_OPTIONS = [
  { value: '5', label: '5 แถว' },
  { value: '10', label: '10 แถว' },
];

const getToken = () =>
  typeof window !== 'undefined'
    ? document.cookie.split('; ').find(r => r.startsWith('auth_token='))?.split('=')[1]
    : null;

export default function FireExtManagePage() {
  const [data, setData] = useState<FireExtData[]>([]);
  const [loading, setLoading] = useState(true);
  const [limit, setLimit] = useState(5);
  const [pagination, setPagination] = useState<PaginationData>({
    count: 0, total_count: 0, total_pages: 1, current_page: 1,
  });
  const [user, setUser] = useState<UserStaffInfo | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [editItem, setEditItem] = useState<FireExtData | null>(null);
  const [editLoading, setEditLoading] = useState(false);

  const fetchData = async (page = 1, customLimit?: number, skipDelay = false) => {
    setLoading(true);
    try {
      const promises: Promise<any>[] = [getFireExtViewsData({ page, limit: customLimit ?? limit })];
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

  const handleAddSubmit = async (req: FireExtAddRequest) => {
    setAddLoading(true);
    try {
      await addFireExtData(req);
      showAlert('บันทึกสำเร็จ', 'เพิ่มถังดับเพลิงเรียบร้อยแล้ว', 'success');
      setAddOpen(false);
      fetchData(1);
    } catch (err) {
      showAlert('บันทึกไม่สำเร็จ', err instanceof Error ? err.message : 'เกิดข้อผิดพลาด', 'error');
      throw err;
    } finally {
      setAddLoading(false);
    }
  };

  const handleEditSubmit = async (req: FireExtUpdateRequest) => {
    setEditLoading(true);
    try {
      await updateFireExtData(req);
      showAlert('แก้ไขสำเร็จ', 'แก้ไขถังดับเพลิงเรียบร้อยแล้ว', 'success');
      setEditItem(null);
      fetchData(pagination.current_page, undefined, true);
    } catch (err) {
      showAlert('แก้ไขไม่สำเร็จ', err instanceof Error ? err.message : 'เกิดข้อผิดพลาด', 'error');
      setEditItem(null);
    } finally {
      setEditLoading(false);
    }
  };

  const handleDelete = async (item: FireExtData) => {
    const confirmed = await showConfirm(
      `ต้องการลบถังดับเพลิง "${item.code}" ใช่หรือไม่?`,
      {},
      { confirm: '#ef4444', cancel: '#6b7280' },
      { confirm: 'ลบ', cancel: 'ยกเลิก' }
    );
    if (!confirmed) return;

    const targetPage = pagination.count === 1 && pagination.current_page > 1
      ? pagination.current_page - 1
      : pagination.current_page;

    try {
      await deleteFireExtData(item.id);
      showAlert('ลบสำเร็จ', 'ลบถังดับเพลิงเรียบร้อยแล้ว', 'success');
      fetchData(targetPage, undefined, true);
    } catch (err) {
      showAlert('ลบไม่สำเร็จ', err instanceof Error ? err.message : 'เกิดข้อผิดพลาด', 'error');
      fetchData(targetPage, undefined, true);
    }
  };

  const handleQRCode = (item: FireExtData) => {
    const url = `${API_BASE_URL}${API_ENDPOINTS.FIRE_EXT_MANAGE.QRCODE(item.id)}`;
    const token = getToken();
    fetch(url, { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.blob())
      .then(blob => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `qr-${item.code}.png`;
        link.click();
        URL.revokeObjectURL(link.href);
      })
      .catch(() => showAlert('เกิดข้อผิดพลาด', 'ไม่สามารถดาวน์โหลด QR Code ได้', 'error'));
  };

  const columns = useFireExtManageColumns(
    (item) => setEditItem(item),
    handleDelete,
    handleQRCode,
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
        <FireExtManageHeader />
        <FireExtManageTableSection
          columns={columns}
          data={data}
          loading={loading}
          limit={limit}
          limitOptions={LIMIT_OPTIONS}
          pagination={pagination}
          onLimitChange={(newLimit) => { setLimit(newLimit); fetchData(1, newLimit, true); }}
          onPageChange={(page) => fetchData(page, undefined, true)}
          onAdd={() => setAddOpen(true)}
        />
      </div>

      <FireExtAddModal
        isOpen={addOpen}
        onClose={() => setAddOpen(false)}
        onSubmit={handleAddSubmit}
        loading={addLoading}
      />

      <FireExtUpdateModal
        isOpen={!!editItem}
        onClose={() => setEditItem(null)}
        onSubmit={handleEditSubmit}
        data={editItem}
        loading={editLoading}
      />
    </div>
  );
}
