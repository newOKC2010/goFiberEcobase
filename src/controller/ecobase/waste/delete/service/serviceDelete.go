package serviceDeleteWaste

import (
	"context"
	"errors"
	"time"

	"github.com/uptrace/bun"

	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func DeleteWasteRecord(db *bun.DB, id int, role string) error {
	ctx := context.Background()

	if role != "admin" && role != "super_admin" {
		return errors.New("ไม่มีสิทธิ์ลบข้อมูล")
	}

	var record modelEcobase.WasteMain
	err := db.NewSelect().
		Model(&record).
		Where("wm.id = ?", id).
		Where("wm.deleted_at IS NULL").
		Scan(ctx)

	if err != nil {
		return errors.New("ไม่พบข้อมูลที่ต้องการลบ หรือข้อมูลมีการ ลบไปแล้ว")
	}

	now := time.Now()
	_, err = db.NewUpdate().
		Model(&record).
		Set("deleted_at = ?", now).
		Where("id = ?", id).
		Exec(ctx)

	if err != nil {
		return err
	}

	return nil
}
