package serviceDashboard

import (
	"context"

	"github.com/uptrace/bun"

	utilsDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard/utils"
)

func GetSumData(db *bun.DB, userID int, role string, startDate, endDate, startTime, endTime string) ([]utilsDashboard.MonthlySumData, error) {
	ctx := context.Background()
	var monthlyData []utilsDashboard.MonthlySumData

	query := db.NewSelect().
		Table("main_ecobase").
		ColumnExpr("EXTRACT(YEAR FROM checked_date)::int as year").
		ColumnExpr("EXTRACT(MONTH FROM checked_date)::int as month").
		ColumnExpr("ROUND(SUM(electricity_usage)::numeric, 2) as electricity_usage_sum").
		ColumnExpr("ROUND(SUM(water_usage)::numeric, 2) as water_usage_sum").
		ColumnExpr("ROUND(SUM(wastewater_inflow)::numeric, 2) as wastewater_inflow_sum").
		ColumnExpr("ROUND(SUM(wastewater_outflow)::numeric, 2) as wastewater_outflow_sum").
		ColumnExpr("ROUND(SUM(chemical_usage)::numeric, 2) as chemical_usage_sum").
		ColumnExpr("ROUND(SUM(sludge_removal)::numeric, 2) as sludge_removal_sum").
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

	query = query.GroupExpr("EXTRACT(YEAR FROM checked_date)").GroupExpr("EXTRACT(MONTH FROM checked_date)").Order("year").Order("month")

	err := query.Scan(ctx, &monthlyData)
	return monthlyData, err
}
