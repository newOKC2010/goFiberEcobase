package handlerUpdateFireExt

import (
	"errors"
	"strings"
	"time"

	utilsUpdateFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/update/utils"
)

func ValidateUpdateData(req utilsUpdateFireExt.UpdateFireExtRequest) error {
	if req.ID <= 0 {
		return errors.New("id ต้องมากกว่า 0")
	}

	if strings.TrimSpace(req.Code) == "" {
		return errors.New("code ต้องไม่ว่าง")
	}

	if strings.TrimSpace(req.Location) == "" {
		return errors.New("location ต้องไม่ว่าง")
	}

	var mfgDate, expireDate time.Time
	var hasMfg, hasExpire bool

	if req.MfgDate != nil && *req.MfgDate != "" {
		t, err := time.Parse("2006-01-02", *req.MfgDate)
		if err != nil {
			return errors.New("รูปแบบ mfg_date ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD")
		}
		mfgDate = t
		hasMfg = true
	}

	if req.ExpireDate != nil && *req.ExpireDate != "" {
		t, err := time.Parse("2006-01-02", *req.ExpireDate)
		if err != nil {
			return errors.New("รูปแบบ expire_date ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD")
		}
		expireDate = t
		hasExpire = true
	}

	if hasMfg && hasExpire && !mfgDate.Before(expireDate) {
		return errors.New("วันที่ผลิต (mfg_date) ต้องน้อยกว่าวันหมดอายุ (expire_date)")
	}

	return nil
}
