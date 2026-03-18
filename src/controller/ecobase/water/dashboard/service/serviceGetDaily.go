package serviceDashboard

import (
	"context"

	"github.com/uptrace/bun"

	utilsDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard/utils"
)

func GetDailyData(db *bun.DB, userID int, role string, startDate, endDate, startTime, endTime string) ([]utilsDashboard.DailyData, error) {
	ctx := context.Background()

	type DailySumData struct {
		Year              int      `bun:"year"`
		Month             int      `bun:"month"`
		Day               int      `bun:"day"`
		ElectricityUsage  *float64 `bun:"electricity_usage_sum"`
		WaterUsage        *float64 `bun:"water_usage_sum"`
		WastewaterInflow  *float64 `bun:"wastewater_inflow_sum"`
		WastewaterOutflow *float64 `bun:"wastewater_outflow_sum"`
		ChemicalUsage     *float64 `bun:"chemical_usage_sum"`
		SludgeRemoval     *float64 `bun:"sludge_removal_sum"`
	}

	var sumData []DailySumData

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
		Where("deleted_at IS NULL")

	if startDate != "" && endDate != "" {
		query = query.Where("checked_date BETWEEN ? AND ?", startDate, endDate)
	}

	if startTime != "" && endTime != "" {
		query = query.Where("checked_time BETWEEN ? AND ?", startTime, endTime)
	}

	query = query.GroupExpr("EXTRACT(YEAR FROM checked_date)").GroupExpr("EXTRACT(MONTH FROM checked_date)").GroupExpr("EXTRACT(DAY FROM checked_date)").Order("year").Order("month").Order("day")

	if err := query.Scan(ctx, &sumData); err != nil {
		return nil, err
	}

	var dailyData []utilsDashboard.DailyData

	for _, day := range sumData {
		item := utilsDashboard.DailyData{
			Year:              day.Year,
			Month:             day.Month,
			Day:               day.Day,
			ElectricityUsage:  day.ElectricityUsage,
			WaterUsage:        day.WaterUsage,
			WastewaterInflow:  day.WastewaterInflow,
			WastewaterOutflow: day.WastewaterOutflow,
			ChemicalUsage:     day.ChemicalUsage,
			SludgeRemoval:     day.SludgeRemoval,
		}

		type DayStatusRow struct {
			TreatmentSystemStatusName *string `bun:"treatment_system_status_name"`
			WaterPumpStatusName       *string `bun:"water_pump_status_name"`
			AeratorStatusName         *string `bun:"aerator_status_name"`
			WastewaterMixerStatusName *string `bun:"wastewater_mixer_status_name"`
			ChemicalMixerStatusName   *string `bun:"chemical_mixer_status_name"`
			SludgePumpStatusName      *string `bun:"sludge_pump_status_name"`
		}

		var allRows []DayStatusRow

		statusQuery := db.NewSelect().
			TableExpr("main_ecobase me").
			ColumnExpr("(SELECT es.status_name FROM status_ecobase es WHERE es.status_id = me.treatment_system_status_id) as treatment_system_status_name").
			ColumnExpr("(SELECT es.status_name FROM status_ecobase es WHERE es.status_id = me.water_pump_status_id) as water_pump_status_name").
			ColumnExpr("(SELECT es.status_name FROM status_ecobase es WHERE es.status_id = me.aerator_status_id) as aerator_status_name").
			ColumnExpr("(SELECT es.status_name FROM status_ecobase es WHERE es.status_id = me.wastewater_mixer_status_id) as wastewater_mixer_status_name").
			ColumnExpr("(SELECT es.status_name FROM status_ecobase es WHERE es.status_id = me.chemical_mixer_status_id) as chemical_mixer_status_name").
			ColumnExpr("(SELECT es.status_name FROM status_ecobase es WHERE es.status_id = me.sludge_pump_status_id) as sludge_pump_status_name").
			Where("me.deleted_at IS NULL").
			Where("EXTRACT(YEAR FROM me.checked_date) = ?", day.Year).
			Where("EXTRACT(MONTH FROM me.checked_date) = ?", day.Month).
			Where("EXTRACT(DAY FROM me.checked_date) = ?", day.Day)

		if err := statusQuery.Scan(ctx, &allRows); err != nil {
			return nil, err
		}

		item.TreatmentSystemStatusName = worstStatusName(allRows, func(r DayStatusRow) *string { return r.TreatmentSystemStatusName })
		item.WaterPumpStatusName = worstStatusName(allRows, func(r DayStatusRow) *string { return r.WaterPumpStatusName })
		item.AeratorStatusName = worstStatusName(allRows, func(r DayStatusRow) *string { return r.AeratorStatusName })
		item.WastewaterMixerStatusName = worstStatusName(allRows, func(r DayStatusRow) *string { return r.WastewaterMixerStatusName })
		item.ChemicalMixerStatusName = worstStatusName(allRows, func(r DayStatusRow) *string { return r.ChemicalMixerStatusName })
		item.SludgePumpStatusName = worstStatusName(allRows, func(r DayStatusRow) *string { return r.SludgePumpStatusName })

		dailyData = append(dailyData, item)
	}

	return dailyData, nil
}

func statusPriority(name *string) int {
	if name == nil {
		return 0
	}
	switch *name {
	case "ผิดปกติ":
		return 4
	case "ซ่อมบำรุง":
		return 3
	case "ไม่ได้ใช้งาน":
		return 2
	case "ปกติ":
		return 1
	default:
		return 0
	}
}

func worstStatusName[T any](rows []T, getter func(T) *string) *string {
	var worst *string
	worstP := -1
	for _, r := range rows {
		val := getter(r)
		p := statusPriority(val)
		if p > worstP {
			worstP = p
			worst = val
		}
	}
	return worst
}
