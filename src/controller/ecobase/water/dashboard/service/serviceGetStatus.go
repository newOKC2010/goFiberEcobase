package serviceDashboard

import (
	"context"

	"github.com/uptrace/bun"

	utilsDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard/utils"
)

func GetStatusPercentage(db *bun.DB, userID int, role string, startDate, endDate, startTime, endTime string) (*utilsDashboard.StatusPercentageData, error) {
	ctx := context.Background()

	baseQuery := db.NewSelect().
		Table("main_ecobase").
		Where("deleted_at IS NULL")

	if role != "admin" && role != "super_admin" {
		baseQuery = baseQuery.Where("checked_by = ?", userID)
	}

	if startDate != "" && endDate != "" {
		baseQuery = baseQuery.Where("checked_date BETWEEN ? AND ?", startDate, endDate)
	}

	if startTime != "" && endTime != "" {
		baseQuery = baseQuery.Where("checked_time BETWEEN ? AND ?", startTime, endTime)
	}

	result := &utilsDashboard.StatusPercentageData{
		TreatmentSystem: &utilsDashboard.StatusCount{},
		WaterPump:       &utilsDashboard.StatusCount{},
		Aerator:         &utilsDashboard.StatusCount{},
		WastewaterMixer: &utilsDashboard.StatusCount{},
		ChemicalMixer:   &utilsDashboard.StatusCount{},
		SludgePump:      &utilsDashboard.StatusCount{},
	}

	equipments := map[string]*utilsDashboard.StatusCount{
		"treatment_system_status_id": result.TreatmentSystem,
		"water_pump_status_id":       result.WaterPump,
		"aerator_status_id":          result.Aerator,
		"wastewater_mixer_status_id": result.WastewaterMixer,
		"chemical_mixer_status_id":   result.ChemicalMixer,
		"sludge_pump_status_id":      result.SludgePump,
	}

	for column, statusCount := range equipments {
		var data struct {
			Normal      *float64 `bun:"normal"`
			Abnormal    *float64 `bun:"abnormal"`
			Maintenance *float64 `bun:"maintenance"`
			NotInUse    *float64 `bun:"not_in_use"`
			None        *float64 `bun:"none"`
		}

		query := baseQuery.
			ColumnExpr("ROUND((COUNT(CASE WHEN " + column + " = 1 THEN 1 END) * 100.0 / NULLIF(COUNT(*), 0))::numeric, 2) as normal").
			ColumnExpr("ROUND((COUNT(CASE WHEN " + column + " = 2 THEN 1 END) * 100.0 / NULLIF(COUNT(*), 0))::numeric, 2) as abnormal").
			ColumnExpr("ROUND((COUNT(CASE WHEN " + column + " = 3 THEN 1 END) * 100.0 / NULLIF(COUNT(*), 0))::numeric, 2) as maintenance").
			ColumnExpr("ROUND((COUNT(CASE WHEN " + column + " = 4 THEN 1 END) * 100.0 / NULLIF(COUNT(*), 0))::numeric, 2) as not_in_use").
			ColumnExpr("ROUND((COUNT(CASE WHEN " + column + " = 5 OR " + column + " IS NULL THEN 1 END) * 100.0 / NULLIF(COUNT(*), 0))::numeric, 2) as none")

		err := query.Scan(ctx, &data)
		if err != nil {
			return nil, err
		}

		statusCount.Normal = data.Normal
		statusCount.Abnormal = data.Abnormal
		statusCount.Maintenance = data.Maintenance
		statusCount.NotInUse = data.NotInUse
		statusCount.None = data.None
	}

	return result, nil
}
