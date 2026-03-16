package serviceUpdate

import (
	"context"
	"fmt"
	"time"

	"github.com/uptrace/bun"

	utilsUpdate "go-fiber-ecobase/src/controller/ecobase/water/update/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func UpdateEcobaseData(db *bun.DB, userID int, role string, req utilsUpdate.UpdateRequest) error {
	ctx := context.Background()

	existing := new(modelEcobase.MainEcobase)
	err := db.NewSelect().Model(existing).Where("id = ?", req.ID).Where("deleted_at IS NULL").Scan(ctx)
	if err != nil {
		return fmt.Errorf("ไม่พบข้อมูลที่ต้องการแก้ไข หรือข้อมูลถูกลบไปแล้ว")
	}

	if role != "admin" && role != "super_admin" && existing.CheckedBy != userID {
		return fmt.Errorf("ไม่มีสิทธิ์แก้ไขข้อมูลนี้")
	}

	query := db.NewUpdate().Model(existing).Where("id = ?", req.ID)

	if req.CheckedDate != nil {
		checkedDate, err := time.Parse("2006-01-02", *req.CheckedDate)
		if err != nil {
			return err
		}
		query = query.Set("checked_date = ?", checkedDate)
	}

	if req.CheckedTime != nil {
		parsedTime, err := time.Parse("15:04:05", *req.CheckedTime)
		if err != nil {
			return err
		}
		checkedTime := time.Date(2000, 1, 1, parsedTime.Hour(), parsedTime.Minute(), parsedTime.Second(), 0, time.UTC)
		query = query.Set("checked_time = ?", checkedTime)
	}

	if req.ElectricityUsage != nil {
		query = query.Set("electricity_usage = ?", req.ElectricityUsage)
	}
	if req.WaterUsage != nil {
		query = query.Set("water_usage = ?", req.WaterUsage)
	}
	if req.WastewaterInflow != nil {
		query = query.Set("wastewater_inflow = ?", req.WastewaterInflow)
	}
	if req.WastewaterOutflow != nil {
		query = query.Set("wastewater_outflow = ?", req.WastewaterOutflow)
	}
	if req.ChemicalUsage != nil {
		query = query.Set("chemical_usage = ?", req.ChemicalUsage)
	}
	if req.TreatmentSystemStatus != nil {
		query = query.Set("treatment_system_status_id = ?", req.TreatmentSystemStatus)
	}
	if req.WaterPumpStatus != nil {
		query = query.Set("water_pump_status_id = ?", req.WaterPumpStatus)
	}
	if req.AeratorStatus != nil {
		query = query.Set("aerator_status_id = ?", req.AeratorStatus)
	}
	if req.WastewaterMixerStatus != nil {
		query = query.Set("wastewater_mixer_status_id = ?", req.WastewaterMixerStatus)
	}
	if req.ChemicalMixerStatus != nil {
		query = query.Set("chemical_mixer_status_id = ?", req.ChemicalMixerStatus)
	}
	if req.SludgePumpStatus != nil {
		query = query.Set("sludge_pump_status_id = ?", req.SludgePumpStatus)
	}
	if req.PhValue != nil {
		query = query.Set("ph_value = ?", req.PhValue)
	}
	if req.SludgeRemoval != nil {
		query = query.Set("sludge_removal = ?", req.SludgeRemoval)
	}
	if req.ResidualChlorine != nil {
		query = query.Set("residual_chlorine = ?", req.ResidualChlorine)
	}

	query = query.Set("updated_at = ?", time.Now())

	_, err = query.Exec(ctx)
	return err
}
