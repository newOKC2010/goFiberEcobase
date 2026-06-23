package utilsDeleteFireCheck

type DeleteFireCheckRequest struct {
	ID int `json:"id"`
}

type DeleteFireCheckResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
}
