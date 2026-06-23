package servicePublicFireExt

import (
	"context"
	"errors"

	"github.com/uptrace/bun"

	utilsPublicFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/public/utils"
	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
)

func GetFireExtByCode(db *bun.DB, code string) (*utilsPublicFireExt.FireExtPublicData, error) {
	ctx := context.Background()

	var record modelEcobase.FireExtinguisher
	err := db.NewSelect().
		Model(&record).
		Where("fe.code = ?", code).
		Where("fe.deleted_at IS NULL").
		Scan(ctx)
	if err != nil {
		return nil, errors.New("ไม่พบข้อมูลถังดับเพลิง")
	}

	var inspections []modelEcobase.FireExtinguisherInspection
	err = db.NewSelect().
		Model(&inspections).
		Where("fei.extinguisher_id = ?", record.ID).
		Where("fei.deleted_at IS NULL").
		Order("fei.inspected_at ASC").
		Scan(ctx)
	if err != nil {
		return nil, err
	}

	data := &utilsPublicFireExt.FireExtPublicData{
		ID:       record.ID,
		Code:     record.Code,
		Location: record.Location,
		Type:     record.Type,
	}

	if record.MfgDate != nil {
		s := record.MfgDate.Format("2006-01-02")
		data.MfgDate = &s
	}

	if record.ExpireDate != nil {
		s := record.ExpireDate.Format("2006-01-02")
		data.ExpireDate = &s
	}

	for _, ins := range inspections {
		data.Inspections = append(data.Inspections, utilsPublicFireExt.InspectionItem{
			ID:            ins.ID,
			InspectedAt:   ins.InspectedAt.Format("2006-01-02"),
			HoseOk:        ins.HoseOk,
			HandleOk:      ins.HandleOk,
			BodyOk:        ins.BodyOk,
			GaugeOk:       ins.GaugeOk,
			ObstructionOk: ins.ObstructionOk,
			InspectorID:   ins.InspectorID,
			CreatedAt:     ins.CreatedAt,
		})
	}

	if data.Inspections == nil {
		data.Inspections = []utilsPublicFireExt.InspectionItem{}
	}

	return data, nil
}
