package serviceDeleteFireCheck

import (
	"context"
	"errors"
	"time"

	"github.com/uptrace/bun"

	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func DeleteFireCheckRecord(db *bun.DB, id int) error {
	ctx := context.Background()
	record := new(modelEcobase.FireExtinguisherInspection)

	err := db.NewSelect().
		Model(record).
		Where("id = ?", id).
		Where("deleted_at IS NULL").
		Scan(ctx)
	if err != nil {
		return errors.New("ไม่พบข้อมูลการตรวจสอบที่ระบุ")
	}

	now := time.Now()
	record.DeletedAt = &now

	_, err = db.NewUpdate().Model(record).WherePK().Exec(ctx)
	return err
}
