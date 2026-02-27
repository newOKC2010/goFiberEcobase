package utilsDelete

type DeleteRequest struct {
	ID int `json:"id"`
}

type DeleteResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
}
