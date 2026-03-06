package handlerUpdateWaste

import (
	"errors"
	"fmt"
	"math"

	utilsUpdateWaste "go-fiber-ecobase/src/controller/ecobase/waste/update/utils"
)

func ValidateUpdateData(req utilsUpdateWaste.UpdateWasteRequest) error {
	if req.ID <= 0 {
		return errors.New("id ต้องมากกว่า 0")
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
				return errors.New("มีทศนิยมไม่เกิน 2 ตำแหน่ง")
			}
		}
	}

	return nil
}
