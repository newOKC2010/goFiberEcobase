package handlerUpdateFireCheck

import (
	"errors"
	"time"

	utilsUpdateFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/update/utils"
)

func ValidateUpdateFireCheck(req utilsUpdateFireCheck.UpdateFireCheckRequest) error {
	if req.ID <= 0 {
		return errors.New("id ต้องมากกว่า 0")
	}

	if req.InspectedAt != nil && *req.InspectedAt != "" {
		if _, err := time.Parse("2006-01-02", *req.InspectedAt); err != nil {
			return errors.New("รูปแบบ inspected_at ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD")
		}
	}

	return nil
}
