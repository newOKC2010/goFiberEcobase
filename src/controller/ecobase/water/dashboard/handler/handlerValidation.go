package handlerDashboard

import (
	"fmt"
	"time"

	utilsDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard/utils"
)

func ValidateDateRange(query utilsDashboard.DashboardQuery) error {
	if query.StartDate != "" {
		if _, err := time.Parse("2006-01-02", query.StartDate); err != nil {
			return fmt.Errorf("start_date ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD")
		}
	}

	if query.EndDate != "" {
		if _, err := time.Parse("2006-01-02", query.EndDate); err != nil {
			return fmt.Errorf("end_date ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD")
		}
	}

	if query.StartTime != "" {
		if _, err := time.Parse("15:04:05", query.StartTime); err != nil {
			return fmt.Errorf("start_time ไม่ถูกต้อง ต้องเป็น HH:MM:SS")
		}
	}

	if query.EndTime != "" {
		if _, err := time.Parse("15:04:05", query.EndTime); err != nil {
			return fmt.Errorf("end_time ไม่ถูกต้อง ต้องเป็น HH:MM:SS")
		}
	}

	return nil
}
