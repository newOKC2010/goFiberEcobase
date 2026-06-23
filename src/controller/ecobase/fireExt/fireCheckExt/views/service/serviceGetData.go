package serviceFireCheckViews

import (
	"context"

	"github.com/uptrace/bun"

	utilsFireCheckViews "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/views/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func GetAllFireCheckData(db *bun.DB, extinguisherID, page, limit int, startDate, endDate string) ([]utilsFireCheckViews.FireCheckData, int, error) {
	ctx := context.Background()
	var records []modelEcobase.FireExtinguisherInspection

	query := db.NewSelect().
		Model(&records).
		Where("fei.deleted_at IS NULL")

	if extinguisherID > 0 {
		query = query.Where("fei.extinguisher_id = ?", extinguisherID)
	}

	if startDate != "" {
		query = query.Where("fei.inspected_at >= ?", startDate)
	}

	if endDate != "" {
		query = query.Where("fei.inspected_at <= ?", endDate)
	}

	total, err := query.Count(ctx)
	if err != nil {
		return nil, 0, err
	}

	if limit > 0 {
		offset := (page - 1) * limit
		query = query.Offset(offset).Limit(limit)
	}

	err = query.Order("fei.inspected_at ASC").Relation("Extinguisher").Scan(ctx)
	if err != nil {
		return nil, 0, err
	}

	return convertToFireCheckData(records), total, nil
}

func convertToFireCheckData(records []modelEcobase.FireExtinguisherInspection) []utilsFireCheckViews.FireCheckData {
	var data []utilsFireCheckViews.FireCheckData

	for _, r := range records {
		code := ""
		if r.Extinguisher != nil {
			code = r.Extinguisher.Code
		}
		data = append(data, utilsFireCheckViews.FireCheckData{
			ID:               r.ID,
			ExtinguisherID:   r.ExtinguisherID,
			ExtinguisherCode: code,
			InspectedAt:      r.InspectedAt.Format("2006-01-02"),
			HoseOk:           r.HoseOk,
			HandleOk:         r.HandleOk,
			BodyOk:           r.BodyOk,
			GaugeOk:          r.GaugeOk,
			ObstructionOk:    r.ObstructionOk,
			InspectorID:      r.InspectorID,
			CreatedAt:        r.CreatedAt,
		})
	}

	return data
}
