package serviceWasteDashboard

import (
	"context"

	"github.com/uptrace/bun"

	utilsWasteDashboard "go-fiber-ecobase/src/controller/ecobase/waste/dashboard/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func GetWasteSumData(db *bun.DB, startDate, endDate string) ([]utilsWasteDashboard.WasteSumData, error) {
	ctx := context.Background()
	var sumData []utilsWasteDashboard.WasteSumData

	query := db.NewSelect().
		Model((*modelEcobase.WasteMain)(nil)).
		ColumnExpr("EXTRACT(YEAR FROM record_date)::int as year").
		ColumnExpr("EXTRACT(MONTH FROM record_date)::int as month").
		ColumnExpr("ROUND(COALESCE(SUM(CASE WHEN waste_type_id = 1 THEN amount ELSE 0 END), 0)::numeric, 2) as waste_general_sum").
		ColumnExpr("ROUND(COALESCE(SUM(CASE WHEN waste_type_id = 2 THEN amount ELSE 0 END), 0)::numeric, 2) as waste_recycle_sum").
		ColumnExpr("ROUND(COALESCE(SUM(CASE WHEN waste_type_id = 3 THEN amount ELSE 0 END), 0)::numeric, 2) as waste_danger_sum").
		ColumnExpr("ROUND(COALESCE(SUM(CASE WHEN waste_type_id = 4 THEN amount ELSE 0 END), 0)::numeric, 2) as waste_inject_sum").
		Where("deleted_at IS NULL")

	if startDate != "" && endDate != "" {
		query = query.Where("record_date >= ?", startDate).Where("record_date <= ?", endDate)
	}

	err := query.
		GroupExpr("EXTRACT(YEAR FROM record_date)").
		GroupExpr("EXTRACT(MONTH FROM record_date)").
		Order("year DESC").
		Order("month DESC").
		Scan(ctx, &sumData)

	if err != nil {
		return nil, err
	}

	return sumData, nil
}
