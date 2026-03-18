package serviceUpdateWaste

import (
	"context"
	"errors"

	"github.com/uptrace/bun"

	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func UpdateWasteAmount(db *bun.DB, id int, amount float64, userID int, role string) error {
	ctx := context.Background()

	var record modelEcobase.WasteMain
	err := db.NewSelect().
		Model(&record).
		Where("wm.id = ?", id).
		Where("wm.deleted_at IS NULL").
		Scan(ctx)

	if err != nil {
		return errors.New("ไม่พบข้อมูลที่ต้องการแก้ไข หรือข้อมูลมีการ ลบไปแล้ว")
	}

	if role != "admin" && role != "super_admin" {
		if record.CheckedBy != userID {
			return errors.New("ไม่มีสิทธิ์แก้ไขข้อมูลนี้")
		}
	}

	_, err = db.NewUpdate().
		Model(&record).
		Set("amount = ?", amount).
		Where("id = ?", id).
		Exec(ctx)

	if err != nil {
		return err
	}

	return nil
}
