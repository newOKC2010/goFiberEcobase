package serviceDeleteFireExt

import (
	"context"
	"errors"
	"time"

	"github.com/uptrace/bun"

	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func DeleteFireExtRecord(db *bun.DB, id int) error {
	ctx := context.Background()

	var record modelEcobase.FireExtinguisher
	err := db.NewSelect().
		Model(&record).
		Where("fe.id = ?", id).
		Where("fe.deleted_at IS NULL").
		Scan(ctx)
	if err != nil {
		return errors.New("ไม่พบข้อมูลที่ต้องการลบ หรือข้อมูลมีการลบไปแล้ว")
	}

	now := time.Now()
	_, err = db.NewUpdate().
		Model(&record).
		Set("deleted_at = ?", now).
		Where("id = ?", id).
		Exec(ctx)

	return err
}
