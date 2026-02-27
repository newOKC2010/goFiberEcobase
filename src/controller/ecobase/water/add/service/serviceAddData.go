package serviceAdd

import (
	"context"
	"time"

	"github.com/uptrace/bun"

	utilsAdd "go-fiber-ecobase/src/controller/ecobase/water/add/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func AddEcobaseData(db *bun.DB, userID int, req utilsAdd.AddRequest) (int, error) {
	ctx := context.Background()

	checkedDate, err := time.Parse("2006-01-02", req.CheckedDate)
	if err != nil {
		return 0, err
	}

	parsedTime, err := time.Parse("15:04:05", req.CheckedTime)
	if err != nil {
		return 0, err
	}

	checkedTime := time.Date(2000, 1, 1, parsedTime.Hour(), parsedTime.Minute(), parsedTime.Second(), 0, time.UTC)

	data := &modelEcobase.MainEcobase{
		CheckedBy:               userID,
		CheckedDate:             checkedDate,
		CheckedTime:             checkedTime,
		ElectricityUsage:        req.ElectricityUsage,
		WaterUsage:              req.WaterUsage,
		WastewaterInflow:        req.WastewaterInflow,
		WastewaterOutflow:       req.WastewaterOutflow,
		ChemicalUsage:           req.ChemicalUsage,
		TreatmentSystemStatusID: req.TreatmentSystemStatus,
		WaterPumpStatusID:       req.WaterPumpStatus,
		AeratorStatusID:         req.AeratorStatus,
		WastewaterMixerStatusID: req.WastewaterMixerStatus,
		ChemicalMixerStatusID:   req.ChemicalMixerStatus,
		SludgePumpStatusID:      req.SludgePumpStatus,
		PhValue:                 req.PhValue,
		SludgeRemoval:           req.SludgeRemoval,
		ResidualChlorine:        req.ResidualChlorine,
	}

	_, err = db.NewInsert().Model(data).Exec(ctx)
	if err != nil {
		return 0, err
	}

	return data.ID, nil
}
