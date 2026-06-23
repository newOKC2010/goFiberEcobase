package handlerAddFireCheck

import (
	"errors"
	"time"

	utilsAddFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/add/utils"
)

func ValidateFireCheckData(req utilsAddFireCheck.AddFireCheckRequest) error {
	if req.ExtinguisherID <= 0 {
		return errors.New("extinguisher_id ต้องมากกว่า 0")
	}

	if req.InspectedAt == "" {
		return errors.New("inspected_at ต้องไม่ว่าง")
	}

	if _, err := time.Parse("2006-01-02", req.InspectedAt); err != nil {
		return errors.New("รูปแบบ inspected_at ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD")
	}

	return nil
}
