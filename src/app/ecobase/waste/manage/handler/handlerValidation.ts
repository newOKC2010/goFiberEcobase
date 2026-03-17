export const validateWasteSearchFilters = (startDate: string, endDate: string) => {
  if (!startDate && !endDate) {
    return { isValid: false, message: 'กรุณาเลือกช่วงวันที่ก่อนค้นหา' };
  }
  if (!startDate) {
    return { isValid: false, message: 'กรุณาเลือกวันเริ่มต้นด้วย' };
  }
  if (!endDate) {
    return { isValid: false, message: 'กรุณาเลือกวันสิ้นสุดด้วย' };
  }
  if (new Date(startDate) > new Date(endDate)) {
    return { isValid: false, message: 'วันเริ่มต้นต้องไม่มากกว่าวันสิ้นสุด' };
  }
  return { isValid: true, message: '' };
};
