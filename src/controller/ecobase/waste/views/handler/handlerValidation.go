package handlerWasteViews

import (
	"fmt"
	"time"

	utilsWasteViews "go-fiber-ecobase/src/controller/ecobase/waste/views/utils"
)

func ValidateDateRange(query utilsWasteViews.QueryParams) error {
	dateFormat := "2006-01-02"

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

	if query.StartDate != "" && query.EndDate != "" {
		start, _ := time.Parse(dateFormat, query.StartDate)
		end, _ := time.Parse(dateFormat, query.EndDate)
		if start.After(end) {
			return fmt.Errorf("start_date ต้องน้อยกว่าหรือเท่ากับ end_date")
		}
	}

	return nil
}
