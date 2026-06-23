package utilsFireExtViews

import "time"

type FireExtData struct {
	ID         int        `json:"id"`
	Code       string     `json:"code"`
	Location   *string    `json:"location"`
	Type       *string    `json:"type"`
	MfgDate    *string    `json:"mfg_date"`
	ExpireDate *string    `json:"expire_date"`
	CreatedAt  time.Time  `json:"created_at"`
}

type QueryParams struct {
	Page  int `query:"page"`
	Limit int `query:"limit"`
}

type ViewsResponse struct {
	Success     bool           `json:"success"`
	Message     string         `json:"message"`
	Data        *[]FireExtData `json:"data,omitempty"`
	TotalCount  *int           `json:"total_count,omitempty"`
	TotalPages  *int           `json:"total_pages,omitempty"`
	CurrentPage *int           `json:"current_page,omitempty"`
}
