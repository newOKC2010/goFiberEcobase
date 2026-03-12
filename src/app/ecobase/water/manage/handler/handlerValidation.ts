interface ValidationResult {
  isValid: boolean;
  message?: string;
}

export const validateDateRange = (startDate: string, endDate: string): ValidationResult => {
  if (!startDate?.trim() && !endDate?.trim()) {
    return { isValid: false, message: 'กรุณาเลือกช่วงวันที่ก่อนค้นหา' };
  }

  if (!startDate?.trim()) {
    return { isValid: false, message: 'กรุณาเลือกวันเริ่มต้นด้วย' };
  }

  if (!endDate?.trim()) {
    return { isValid: false, message: 'กรุณาเลือกวันสิ้นสุดด้วย' };
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return { isValid: false, message: 'รูปแบบวันที่ไม่ถูกต้อง' };
  }

  if (start > end) {
    return { isValid: false, message: 'วันเริ่มต้นต้องไม่มากกว่าวันสิ้นสุด' };
  }

  return { isValid: true };
};

export const validateSearchFilters = (
  startDate: string,
  endDate: string,
  startTime?: string,
  endTime?: string
): ValidationResult => {
  const dateValidation = validateDateRange(startDate, endDate);
  
  if (!dateValidation.isValid) {
    return dateValidation;
  }

  if (startTime && endTime) {
    const start = new Date(`2000-01-01 ${startTime}`);
    const end = new Date(`2000-01-01 ${endTime}`);

    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return {
        isValid: false,
        message: 'รูปแบบเวลาไม่ถูกต้อง'
      };
    }
  }

  return { isValid: true };
};
