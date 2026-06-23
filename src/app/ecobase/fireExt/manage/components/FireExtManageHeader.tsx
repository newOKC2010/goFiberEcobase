export default function FireExtManageHeader() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <span className="material-symbols-outlined text-red-500 text-4xl" style={{ fontVariationSettings: "'wght' 700" }}>
          fire_extinguisher
        </span>
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">จัดการถังดับเพลิง</h1>
          <p className="text-sm text-gray-500 font-bold mt-0.5">ข้อมูลถังดับเพลิงทั้งหมดในระบบ</p>
        </div>
      </div>
    </div>
  );
}
