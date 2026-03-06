package utilsDeleteWaste

type DeleteWasteRequest struct {
	ID int `json:"id"`
}

type DeleteWasteResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
}
