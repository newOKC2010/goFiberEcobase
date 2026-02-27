package handlerAdd

import (
	"fmt"
	"time"

	utilsAdd "go-fiber-ecobase/src/controller/ecobase/water/add/utils"
)

func ValidateAddRequest(req utilsAdd.AddRequest) error {
	if req.CheckedDate == "" {
		return fmt.Errorf("checked_date จำเป็นต้องระบุ")
	}

	if req.CheckedTime == "" {
		return fmt.Errorf("checked_time จำเป็นต้องระบุ")
	}

	if _, err := time.Parse("2006-01-02", req.CheckedDate); err != nil {
		return fmt.Errorf("checked_date ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD")
	}

	if _, err := time.Parse("15:04:05", req.CheckedTime); err != nil {
		return fmt.Errorf("checked_time ไม่ถูกต้อง ต้องเป็น HH:MM:SS")
	}

	return nil
}
