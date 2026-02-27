package handlerUpdate

import (
	"fmt"
	"time"

	utilsUpdate "go-fiber-ecobase/src/controller/ecobase/water/update/utils"
)

func ValidateUpdateRequest(req utilsUpdate.UpdateRequest) error {
	if req.ID <= 0 {
		return fmt.Errorf("id จำเป็นต้องระบุ")
	}

	if req.CheckedDate != nil {
		if _, err := time.Parse("2006-01-02", *req.CheckedDate); err != nil {
			return fmt.Errorf("checked_date ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD")
		}
	}

	if req.CheckedTime != nil {
		if _, err := time.Parse("15:04:05", *req.CheckedTime); err != nil {
			return fmt.Errorf("checked_time ไม่ถูกต้อง ต้องเป็น HH:MM:SS")
		}
	}

	return nil
}
