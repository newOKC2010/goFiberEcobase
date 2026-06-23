package utilsFireCheckViews

import "time"

type FireCheckData struct {
	ID               int       `json:"id"`
	ExtinguisherID   int       `json:"extinguisher_id"`
	ExtinguisherCode string    `json:"extinguisher_code"`
	InspectedAt      string    `json:"inspected_at"`
	HoseOk           *bool     `json:"hose_ok"`
	HandleOk         *bool     `json:"handle_ok"`
	BodyOk           *bool     `json:"body_ok"`
	GaugeOk          *bool     `json:"gauge_ok"`
	ObstructionOk    *bool     `json:"obstruction_ok"`
	InspectorID      *int64    `json:"inspector_id"`
	CreatedAt        time.Time `json:"created_at"`
}

type QueryParams struct {
	ExtinguisherID int    `query:"extinguisher_id"`
	StartDate      string `query:"start_date"`
	EndDate        string `query:"end_date"`
	Page           int    `query:"page"`
	Limit          int    `query:"limit"`
}

type ViewsResponse struct {
	Success     bool             `json:"success"`
	Message     string           `json:"message"`
	Data        *[]FireCheckData `json:"data,omitempty"`
	TotalCount  *int             `json:"total_count,omitempty"`
	TotalPages  *int             `json:"total_pages,omitempty"`
	CurrentPage *int             `json:"current_page,omitempty"`
}
