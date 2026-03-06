package serviceAddWaste

import (
	"context"
	"errors"
	"time"

	"github.com/uptrace/bun"

	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func AddWasteRecord(db *bun.DB, userID int, wasteTypeID int, amount float64, recordDate string) (int, error) {
	ctx := context.Background()

	exists, err := db.NewSelect().
		Model((*modelEcobase.WasteType)(nil)).
		Where("id = ?", wasteTypeID).
		Exists(ctx)

	if err != nil {
		return 0, err
	}

	if !exists {
		return 0, errors.New("ไม่พบ waste_type_id ในระบบ")
	}

	parsedDate, err := time.Parse("2006-01-02", recordDate)
	if err != nil {
		return 0, err
	}

	record := &modelEcobase.WasteMain{
		CheckedBy:   userID,
		WasteTypeID: wasteTypeID,
		Amount:      amount,
		RecordDate:  parsedDate,
	}

	_, err = db.NewInsert().Model(record).Exec(ctx)
	if err != nil {
		return 0, err
	}

	return record.ID, nil
}
