package utilsAddWaste

type AddWasteRequest struct {
	WasteTypeID int     `json:"waste_type_id"`
	Amount      float64 `json:"amount"`
	RecordDate  string  `json:"record_date"`
}

type AddWasteResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
	ID      *int   `json:"id,omitempty"`
}
