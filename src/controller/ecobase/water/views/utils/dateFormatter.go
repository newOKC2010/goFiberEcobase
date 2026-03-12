package utilsWater

import (
	"fmt"
	"time"
)

var thaiMonthsShort = []string{
	"ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.",
	"ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค.",
}

// FormatThaiDate formats date to Thai Buddhist calendar format: "01 ม.ค. 69"
func FormatThaiDate(t time.Time) string {
	day := t.Day()
	month := thaiMonthsShort[t.Month()-1]
	year := (t.Year() + 543) % 100 // แปลงเป็น พศ แล้วเอาแค่ 2 หลัก

	return fmt.Sprintf("%02d %s %02d", day, month, year)
}
