package utilsWasteViews

import "time"

type WasteData struct {
	ID         int       `json:"id"`
	CheckedBy  string    `json:"checked_by"`
	WasteType  *string   `json:"waste_type"`
	Amount     float64   `json:"amount"`
	RecordDate string    `json:"record_date"`
	CreatedAt  time.Time `json:"created_at"`
	UpdatedAt  time.Time `json:"updated_at"`
}

type QueryParams struct {
	StartDate string `query:"start_date"`
	EndDate   string `query:"end_date"`
	Page      int    `query:"page"`
	Limit     int    `query:"limit"`
}

type ViewsResponse struct {
	Success     bool         `json:"success"`
	Message     string       `json:"message"`
	Data        *[]WasteData `json:"data,omitempty"`
	TotalCount  *int         `json:"total_count,omitempty"`
	TotalPages  *int         `json:"total_pages,omitempty"`
	CurrentPage *int         `json:"current_page,omitempty"`
}
