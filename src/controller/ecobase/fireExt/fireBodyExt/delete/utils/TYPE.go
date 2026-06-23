package utilsDeleteFireExt

type DeleteFireExtRequest struct {
	ID int `json:"id"`
}

type DeleteFireExtResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
}
