package serviceDashboard

import (
	"context"

	"github.com/uptrace/bun"

	utilsDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard/utils"
)

func GetDailyData(db *bun.DB, userID int, role string, startDate, endDate, startTime, endTime string) ([]utilsDashboard.DailyData, error) {
	ctx := context.Background()
	var dailyData []utilsDashboard.DailyData

	query := db.NewSelect().
		Table("main_ecobase").
		ColumnExpr("EXTRACT(YEAR FROM checked_date)::int as year").
		ColumnExpr("EXTRACT(MONTH FROM checked_date)::int as month").
		ColumnExpr("EXTRACT(DAY FROM checked_date)::int as day").
		ColumnExpr("ROUND(SUM(electricity_usage)::numeric, 2) as electricity_usage_sum").
		ColumnExpr("ROUND(SUM(water_usage)::numeric, 2) as water_usage_sum").
		ColumnExpr("ROUND(SUM(wastewater_inflow)::numeric, 2) as wastewater_inflow_sum").
		ColumnExpr("ROUND(SUM(wastewater_outflow)::numeric, 2) as wastewater_outflow_sum").
		ColumnExpr("ROUND(SUM(chemical_usage)::numeric, 2) as chemical_usage_sum").
		ColumnExpr("ROUND(SUM(sludge_removal)::numeric, 2) as sludge_removal_sum").
		ColumnExpr("MAX(treatment_system_status_id) as treatment_system_status_id").
		ColumnExpr("MAX(water_pump_status_id) as water_pump_status_id").
		ColumnExpr("MAX(aerator_status_id) as aerator_status_id").
		ColumnExpr("MAX(wastewater_mixer_status_id) as wastewater_mixer_status_id").
		ColumnExpr("MAX(chemical_mixer_status_id) as chemical_mixer_status_id").
		ColumnExpr("MAX(sludge_pump_status_id) as sludge_pump_status_id").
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

	query = query.GroupExpr("EXTRACT(YEAR FROM checked_date)").GroupExpr("EXTRACT(MONTH FROM checked_date)").GroupExpr("EXTRACT(DAY FROM checked_date)").Order("year").Order("month").Order("day")

	err := query.Scan(ctx, &dailyData)
	return dailyData, err
}
