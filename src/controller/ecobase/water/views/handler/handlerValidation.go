package handlerWater

import (
	"fmt"
	"time"

	utilsWater "go-fiber-ecobase/src/controller/ecobase/water/views/utils"
)

func ValidateDateRange(query utilsWater.DateRangeQuery) error {
	dateFormat := "2006-01-02"
	timeFormat := "15:04:05"

	if query.StartDate != "" {
		if _, err := time.Parse(dateFormat, query.StartDate); err != nil {
			return fmt.Errorf("start_date ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD")
		}
	}

	if query.EndDate != "" {
		if _, err := time.Parse(dateFormat, query.EndDate); err != nil {
			return fmt.Errorf("end_date ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD")
		}
	}

	if query.StartTime != "" {
		if _, err := time.Parse(timeFormat, query.StartTime); err != nil {
			return fmt.Errorf("start_time ไม่ถูกต้อง ต้องเป็น HH:MM:SS")
		}
	}

	if query.EndTime != "" {
		if _, err := time.Parse(timeFormat, query.EndTime); err != nil {
			return fmt.Errorf("end_time ไม่ถูกต้อง ต้องเป็น HH:MM:SS")
		}
	}

	if query.StartDate != "" && query.EndDate != "" {
		start, _ := time.Parse(dateFormat, query.StartDate)
		end, _ := time.Parse(dateFormat, query.EndDate)
		if start.After(end) {
			return fmt.Errorf("start_date ต้องน้อยกว่าหรือเท่ากับ end_date")
		}
	}

	if query.StartTime != "" && query.EndTime != "" {
		start, _ := time.Parse(timeFormat, query.StartTime)
		end, _ := time.Parse(timeFormat, query.EndTime)
		if start.After(end) {
			return fmt.Errorf("start_time ต้องน้อยกว่าหรือเท่ากับ end_time")
		}
	}

	return nil
}
