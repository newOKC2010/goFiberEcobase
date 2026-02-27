package serviceWater

import (
	"context"

	"github.com/uptrace/bun"

	utilsWater "go-fiber-ecobase/src/controller/ecobase/water/views/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func GetEcobaseDataByUser(db *bun.DB, userID int, startDate, endDate, startTime, endTime string, page, limit int) ([]utilsWater.EcobaseData, int, error) {
	ctx := context.Background()
	var records []modelEcobase.MainEcobase

	query := db.NewSelect().
		Model(&records).
		Relation("TreatmentSystemStatus").
		Relation("WaterPumpStatus").
		Relation("AeratorStatus").
		Relation("WastewaterMixerStatus").
		Relation("ChemicalMixerStatus").
		Relation("SludgePumpStatus").
		Where("checked_by = ?", userID).
		Where("deleted_at IS NULL")

	if startDate != "" && endDate != "" {
		query = query.Where("checked_date BETWEEN ? AND ?", startDate, endDate)
	} else if startDate != "" {
		query = query.Where("checked_date >= ?", startDate)
	} else if endDate != "" {
		query = query.Where("checked_date <= ?", endDate)
	}

	if startTime != "" && endTime != "" {
		query = query.Where("checked_time BETWEEN ? AND ?", startTime, endTime)
	} else if startTime != "" {
		query = query.Where("checked_time >= ?", startTime)
	} else if endTime != "" {
		query = query.Where("checked_time <= ?", endTime)
	}

	total, err := query.Count(ctx)
	if err != nil {
		return nil, 0, err
	}

	if limit > 0 {
		offset := (page - 1) * limit
		query = query.Offset(offset).Limit(limit)
	}

	err = query.Order("checked_date ASC").Order("checked_time ASC").Scan(ctx)
	if err != nil {
		return nil, 0, err
	}

	return convertToEcobaseData(records), total, nil
}

func GetAllEcobaseData(db *bun.DB, startDate, endDate, startTime, endTime string, page, limit int) ([]utilsWater.EcobaseData, int, error) {
	ctx := context.Background()
	var records []modelEcobase.MainEcobase

	query := db.NewSelect().
		Model(&records).
		Relation("TreatmentSystemStatus").
		Relation("WaterPumpStatus").
		Relation("AeratorStatus").
		Relation("WastewaterMixerStatus").
		Relation("ChemicalMixerStatus").
		Relation("SludgePumpStatus").
		Where("deleted_at IS NULL")

	if startDate != "" && endDate != "" {
		query = query.Where("checked_date BETWEEN ? AND ?", startDate, endDate)
	} else if startDate != "" {
		query = query.Where("checked_date >= ?", startDate)
	} else if endDate != "" {
		query = query.Where("checked_date <= ?", endDate)
	}

	if startTime != "" && endTime != "" {
		query = query.Where("checked_time BETWEEN ? AND ?", startTime, endTime)
	} else if startTime != "" {
		query = query.Where("checked_time >= ?", startTime)
	} else if endTime != "" {
		query = query.Where("checked_time <= ?", endTime)
	}

	total, err := query.Count(ctx)
	if err != nil {
		return nil, 0, err
	}

	if limit > 0 {
		offset := (page - 1) * limit
		query = query.Offset(offset).Limit(limit)
	}

	err = query.Order("checked_date ASC").Order("checked_time ASC").Scan(ctx)
	if err != nil {
		return nil, 0, err
	}

	return convertToEcobaseData(records), total, nil
}

func convertToEcobaseData(records []modelEcobase.MainEcobase) []utilsWater.EcobaseData {
	var data []utilsWater.EcobaseData

	for _, record := range records {
		item := utilsWater.EcobaseData{
			ID:                record.ID,
			CheckedBy:         record.CheckedBy,
			CheckedDate:       record.CheckedDate.Format("2006-01-02"),
			CheckedTime:       record.CheckedTime.Format("15:04:05"),
			ElectricityUsage:  record.ElectricityUsage,
			WaterUsage:        record.WaterUsage,
			WastewaterInflow:  record.WastewaterInflow,
			WastewaterOutflow: record.WastewaterOutflow,
			ChemicalUsage:     record.ChemicalUsage,
			PhValue:           record.PhValue,
			SludgeRemoval:     record.SludgeRemoval,
			ResidualChlorine:  record.ResidualChlorine,
			CreatedAt:         record.CreatedAt,
			UpdatedAt:         record.UpdatedAt,
		}

		if record.TreatmentSystemStatus != nil {
			item.TreatmentSystemStatus = &record.TreatmentSystemStatus.StatusName
		}
		if record.WaterPumpStatus != nil {
			item.WaterPumpStatus = &record.WaterPumpStatus.StatusName
		}
		if record.AeratorStatus != nil {
			item.AeratorStatus = &record.AeratorStatus.StatusName
		}
		if record.WastewaterMixerStatus != nil {
			item.WastewaterMixerStatus = &record.WastewaterMixerStatus.StatusName
		}
		if record.ChemicalMixerStatus != nil {
			item.ChemicalMixerStatus = &record.ChemicalMixerStatus.StatusName
		}
		if record.SludgePumpStatus != nil {
			item.SludgePumpStatus = &record.SludgePumpStatus.StatusName
		}

		data = append(data, item)
	}

	return data
}
