package serviceDashboard

import (
	"context"

	"github.com/uptrace/bun"

	utilsDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard/utils"
)

func GetAverageData(db *bun.DB, userID int, role string, startDate, endDate, startTime, endTime string) (*utilsDashboard.AverageData, error) {
	ctx := context.Background()
	avg := new(utilsDashboard.AverageData)

	query := db.NewSelect().
		Table("main_ecobase").
		ColumnExpr("ROUND(AVG(electricity_usage)::numeric, 2) as electricity_usage_avg").
		ColumnExpr("ROUND(AVG(water_usage)::numeric, 2) as water_usage_avg").
		ColumnExpr("ROUND(AVG(wastewater_inflow)::numeric, 2) as wastewater_inflow_avg").
		ColumnExpr("ROUND(AVG(wastewater_outflow)::numeric, 2) as wastewater_outflow_avg").
		ColumnExpr("ROUND(AVG(chemical_usage)::numeric, 2) as chemical_usage_avg").
		ColumnExpr("ROUND(AVG(ph_value)::numeric, 2) as ph_value_avg").
		ColumnExpr("ROUND(AVG(sludge_removal)::numeric, 2) as sludge_removal_avg").
		ColumnExpr("ROUND(AVG(residual_chlorine)::numeric, 2) as residual_chlorine_avg").
		Where("deleted_at IS NULL")

	if role != "admin" && role != "super_admin" {
		query = query.Where("checked_by = ?", userID)
	}

	if startDate != "" && endDate != "" {
		query = query.Where("checked_date BETWEEN ? AND ?", startDate, endDate)
	}

	if startTime != "" && endTime != "" {
		query = query.Where("checked_time BETWEEN ? AND ?", startTime, endTime)
	}

	err := query.Scan(ctx, avg)
	return avg, err
}
