package utilsUpdateWaste

type UpdateWasteRequest struct {
	ID     int     `json:"id"`
	Amount float64 `json:"amount"`
}

type UpdateWasteResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
}
