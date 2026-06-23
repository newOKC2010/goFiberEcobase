package serviceUpdateFireExt

import (
	"context"
	"errors"
	"time"

	"github.com/uptrace/bun"

	utilsUpdateFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/update/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func UpdateFireExtRecord(db *bun.DB, req utilsUpdateFireExt.UpdateFireExtRequest) error {
	ctx := context.Background()

	var record modelEcobase.FireExtinguisher
	err := db.NewSelect().
		Model(&record).
		Where("fe.id = ?", req.ID).
		Where("fe.deleted_at IS NULL").
		Scan(ctx)
	if err != nil {
		return errors.New("ไม่พบข้อมูลที่ต้องการแก้ไข หรือข้อมูลมีการลบไปแล้ว")
	}

	if req.Code != record.Code {
		exists, err := db.NewSelect().
			Model((*modelEcobase.FireExtinguisher)(nil)).
			Where("code = ?", req.Code).
			Where("id != ?", req.ID).
			Where("deleted_at IS NULL").
			Exists(ctx)
		if err != nil {
			return err
		}
		if exists {
			return errors.New("รหัสถัง (code) นี้มีอยู่ในระบบแล้ว")
		}
	}

	loc := req.Location
	record.Code = req.Code
	record.Location = &loc
	record.Type = req.Type
	record.MfgDate = nil
	record.ExpireDate = nil

	if req.MfgDate != nil && *req.MfgDate != "" {
		t, _ := time.Parse("2006-01-02", *req.MfgDate)
		record.MfgDate = &t
	}

	if req.ExpireDate != nil && *req.ExpireDate != "" {
		t, _ := time.Parse("2006-01-02", *req.ExpireDate)
		record.ExpireDate = &t
	}

	_, err = db.NewUpdate().
		Model(&record).
		Column("code", "location", "type", "mfg_date", "expire_date").
		Where("id = ?", req.ID).
		Exec(ctx)

	return err
}
