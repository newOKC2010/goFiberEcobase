package handlerAddWaste

import (
	"errors"
	"fmt"
	"math"
	"time"

	utilsAddWaste "go-fiber-ecobase/src/controller/ecobase/waste/add/utils"
)

func ValidateWasteData(req utilsAddWaste.AddWasteRequest) error {
	if req.WasteTypeID <= 0 {
		return errors.New("waste_type_id ต้องมากกว่า 0")
	}

	if req.Amount <= 0 {
		return errors.New("amount ต้องมากกว่า 0")
	}

	decimal := req.Amount - math.Floor(req.Amount)
	if decimal != 0 {
		decimalStr := fmt.Sprintf("%.10f", decimal)
		dotIndex := 0
		for i, c := range decimalStr {
			if c == '.' {
				dotIndex = i
				break
			}
		}
		if dotIndex > 0 && len(decimalStr) > dotIndex+3 {
			hasNonZero := false
			for i := dotIndex + 3; i < len(decimalStr); i++ {
				if decimalStr[i] != '0' {
					hasNonZero = true
					break
				}
			}
			if hasNonZero {
				return errors.New("amount ต้องมีทศนิยมไม่เกิน 2 ตำแหน่ง")
			}
		}
	}

	if req.RecordDate == "" {
		return errors.New("record_date ต้องไม่ว่าง")
	}

	_, err := time.Parse("2006-01-02", req.RecordDate)
	if err != nil {
		return errors.New("รูปแบบ record_date ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD")
	}

	return nil
}
