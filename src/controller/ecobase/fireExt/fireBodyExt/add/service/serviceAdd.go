package serviceAddFireExt

import (
	"context"
	"errors"
	"time"

	"github.com/uptrace/bun"

	utilsAddFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/add/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func AddFireExtRecord(db *bun.DB, req utilsAddFireExt.AddFireExtRequest) (int, error) {
	ctx := context.Background()

	exists, err := db.NewSelect().
		Model((*modelEcobase.FireExtinguisher)(nil)).
		Where("code = ?", req.Code).
		Where("deleted_at IS NULL").
		Exists(ctx)
	if err != nil {
		return 0, err
	}
	if exists {
		return 0, errors.New("รหัสถัง (code) นี้มีอยู่ในระบบแล้ว")
	}

	loc := req.Location
	record := &modelEcobase.FireExtinguisher{
		Code:     req.Code,
		Location: &loc,
		Type:     req.Type,
	}

	if req.MfgDate != nil && *req.MfgDate != "" {
		t, _ := time.Parse("2006-01-02", *req.MfgDate)
		record.MfgDate = &t
	}

	if req.ExpireDate != nil && *req.ExpireDate != "" {
		t, _ := time.Parse("2006-01-02", *req.ExpireDate)
		record.ExpireDate = &t
	}

	_, err = db.NewInsert().Model(record).Exec(ctx)
	if err != nil {
		return 0, err
	}

	return record.ID, nil
}
