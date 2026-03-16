package serviceDelete

import (
	"context"
	"fmt"
	"time"

	"github.com/uptrace/bun"

	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func DeleteEcobaseData(db *bun.DB, userID int, role string, id int) error {
	ctx := context.Background()

	existing := new(modelEcobase.MainEcobase)
	err := db.NewSelect().Model(existing).Where("id = ?", id).Where("deleted_at IS NULL").Scan(ctx)
	if err != nil {
		return fmt.Errorf("ไม่พบข้อมูลที่ต้องการลบ หรือข้อมูลถูกลบไปแล้ว")
	}

	if role != "admin" && role != "super_admin" && existing.CheckedBy != userID {
		return fmt.Errorf("ไม่มีสิทธิ์ลบข้อมูลนี้")
	}

	now := time.Now()
	_, err = db.NewUpdate().
		Model(existing).
		Set("deleted_at = ?", now).
		Where("id = ?", id).
		Exec(ctx)

	return err
}
