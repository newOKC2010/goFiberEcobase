package serviceFireExtViews

import (
	"context"

	"github.com/uptrace/bun"

	utilsFireExtViews "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/views/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func GetAllFireExtData(db *bun.DB, page, limit int) ([]utilsFireExtViews.FireExtData, int, error) {
	ctx := context.Background()
	var records []modelEcobase.FireExtinguisher

	query := db.NewSelect().
		Model(&records).
		Where("fe.deleted_at IS NULL")

	total, err := query.Count(ctx)
	if err != nil {
		return nil, 0, err
	}

	if limit > 0 {
		offset := (page - 1) * limit
		query = query.Offset(offset).Limit(limit)
	}

	err = query.Order("fe.id DESC").Scan(ctx)
	if err != nil {
		return nil, 0, err
	}

	return convertToFireExtData(records), total, nil
}

func convertToFireExtData(records []modelEcobase.FireExtinguisher) []utilsFireExtViews.FireExtData {
	var data []utilsFireExtViews.FireExtData

	for _, r := range records {
		item := utilsFireExtViews.FireExtData{
			ID:        r.ID,
			Code:      r.Code,
			Location:  r.Location,
			Type:      r.Type,
			CreatedAt: r.CreatedAt,
		}

		if r.MfgDate != nil {
			s := r.MfgDate.Format("2006-01-02")
			item.MfgDate = &s
		}

		if r.ExpireDate != nil {
			s := r.ExpireDate.Format("2006-01-02")
			item.ExpireDate = &s
		}

		data = append(data, item)
	}

	return data
}
