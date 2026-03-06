package serviceWasteViews

import (
	"context"

	"github.com/uptrace/bun"

	utilsWasteViews "go-fiber-ecobase/src/controller/ecobase/waste/views/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func GetWasteDataByUser(db *bun.DB, userID int, startDate, endDate string, page, limit int) ([]utilsWasteViews.WasteData, int, error) {
	ctx := context.Background()
	var records []modelEcobase.WasteMain

	query := db.NewSelect().
		Model(&records).
		Relation("WasteType").
		Relation("User").
		Where("wm.checked_by = ?", userID).
		Where("wm.deleted_at IS NULL")

	if startDate != "" && endDate != "" {
		query = query.Where("record_date BETWEEN ? AND ?", startDate, endDate)
	} else if startDate != "" {
		query = query.Where("record_date >= ?", startDate)
	} else if endDate != "" {
		query = query.Where("record_date <= ?", endDate)
	}

	total, err := query.Count(ctx)
	if err != nil {
		return nil, 0, err
	}

	if limit > 0 {
		offset := (page - 1) * limit
		query = query.Offset(offset).Limit(limit)
	}

	err = query.Order("wm.record_date DESC").Scan(ctx)
	if err != nil {
		return nil, 0, err
	}

	return convertToWasteData(records), total, nil
}

func GetAllWasteData(db *bun.DB, startDate, endDate string, page, limit int) ([]utilsWasteViews.WasteData, int, error) {
	ctx := context.Background()
	var records []modelEcobase.WasteMain

	query := db.NewSelect().
		Model(&records).
		Relation("WasteType").
		Relation("User").
		Where("wm.deleted_at IS NULL")

	if startDate != "" && endDate != "" {
		query = query.Where("record_date BETWEEN ? AND ?", startDate, endDate)
	} else if startDate != "" {
		query = query.Where("record_date >= ?", startDate)
	} else if endDate != "" {
		query = query.Where("record_date <= ?", endDate)
	}

	total, err := query.Count(ctx)
	if err != nil {
		return nil, 0, err
	}

	if limit > 0 {
		offset := (page - 1) * limit
		query = query.Offset(offset).Limit(limit)
	}

	err = query.Order("wm.record_date DESC").Scan(ctx)
	if err != nil {
		return nil, 0, err
	}

	return convertToWasteData(records), total, nil
}

func convertToWasteData(records []modelEcobase.WasteMain) []utilsWasteViews.WasteData {
	var data []utilsWasteViews.WasteData

	for _, record := range records {
		checkedBy := ""
		if record.User != nil {
			checkedBy = record.User.FullName
		}

		wasteType := ""
		if record.WasteType != nil {
			wasteType = record.WasteType.Name
		}

		item := utilsWasteViews.WasteData{
			ID:         record.ID,
			CheckedBy:  checkedBy,
			WasteType:  &wasteType,
			Amount:     record.Amount,
			RecordDate: record.RecordDate.Format("2006-01-02"),
			CreatedAt:  record.CreatedAt,
			UpdatedAt:  record.UpdatedAt,
		}

		data = append(data, item)
	}

	return data
}
