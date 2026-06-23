package utilsPublicFireExt

import "time"

type InspectionItem struct {
	ID            int       `json:"id"`
	InspectedAt   string    `json:"inspected_at"`
	HoseOk        *bool     `json:"hose_ok"`
	HandleOk      *bool     `json:"handle_ok"`
	BodyOk        *bool     `json:"body_ok"`
	GaugeOk       *bool     `json:"gauge_ok"`
	ObstructionOk *bool     `json:"obstruction_ok"`
	InspectorID   *int64    `json:"inspector_id"`
	CreatedAt     time.Time `json:"created_at"`
}

type FireExtPublicData struct {
	ID          int              `json:"id"`
	Code        string           `json:"code"`
	Location    *string          `json:"location"`
	Type        *string          `json:"type"`
	MfgDate     *string          `json:"mfg_date"`
	ExpireDate  *string          `json:"expire_date"`
	Inspections []InspectionItem `json:"inspections"`
}

type PublicResponse struct {
	Success bool               `json:"success"`
	Message string             `json:"message"`
	Data    *FireExtPublicData `json:"data,omitempty"`
}
