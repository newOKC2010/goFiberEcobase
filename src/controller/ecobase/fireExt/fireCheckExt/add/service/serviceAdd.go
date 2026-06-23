package serviceAddFireCheck

import (
	"context"
	"errors"
	"time"

	"github.com/uptrace/bun"

	utilsAddFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/add/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func AddFireCheckRecord(db *bun.DB, req utilsAddFireCheck.AddFireCheckRequest, inspectorID int64) (int, error) {
	ctx := context.Background()

	exists, err := db.NewSelect().
		Model((*modelEcobase.FireExtinguisher)(nil)).
		Where("id = ?", req.ExtinguisherID).
		Where("deleted_at IS NULL").
		Exists(ctx)
	if err != nil {
		return 0, err
	}
	if !exists {
		return 0, errors.New("ไม่พบถังดับเพลิงที่ระบุ")
	}

	inspectedAt, _ := time.Parse("2006-01-02", req.InspectedAt)

	record := &modelEcobase.FireExtinguisherInspection{
		ExtinguisherID: req.ExtinguisherID,
		InspectedAt:    inspectedAt,
		HoseOk:         req.HoseOk,
		HandleOk:       req.HandleOk,
		BodyOk:         req.BodyOk,
		GaugeOk:        req.GaugeOk,
		ObstructionOk:  req.ObstructionOk,
		InspectorID:    &inspectorID,
	}

	_, err = db.NewInsert().Model(record).Exec(ctx)
	if err != nil {
		return 0, err
	}

	return record.ID, nil
}
