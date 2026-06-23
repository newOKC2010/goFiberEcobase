package serviceUpdateFireCheck

import (
	"context"
	"errors"
	"time"

	"github.com/uptrace/bun"

	utilsUpdateFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/update/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func UpdateFireCheckRecord(db *bun.DB, req utilsUpdateFireCheck.UpdateFireCheckRequest) error {
	ctx := context.Background()
	record := new(modelEcobase.FireExtinguisherInspection)

	err := db.NewSelect().
		Model(record).
		Where("id = ?", req.ID).
		Where("deleted_at IS NULL").
		Scan(ctx)
	if err != nil {
		return errors.New("ไม่พบข้อมูลการตรวจสอบที่ระบุ")
	}

	if req.InspectedAt != nil && *req.InspectedAt != "" {
		t, _ := time.Parse("2006-01-02", *req.InspectedAt)
		record.InspectedAt = t
	}
	if req.HoseOk != nil {
		record.HoseOk = req.HoseOk
	}
	if req.HandleOk != nil {
		record.HandleOk = req.HandleOk
	}
	if req.BodyOk != nil {
		record.BodyOk = req.BodyOk
	}
	if req.GaugeOk != nil {
		record.GaugeOk = req.GaugeOk
	}
	if req.ObstructionOk != nil {
		record.ObstructionOk = req.ObstructionOk
	}

	_, err = db.NewUpdate().Model(record).WherePK().Exec(ctx)
	return err
}
