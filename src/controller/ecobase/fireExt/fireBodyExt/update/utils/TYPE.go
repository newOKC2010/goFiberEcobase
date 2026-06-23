package utilsUpdateFireExt

type UpdateFireExtRequest struct {
	ID         int     `json:"id"`
	Code       string  `json:"code"`
	Location   string  `json:"location"`
	Type       *string `json:"type"`
	MfgDate    *string `json:"mfg_date"`
	ExpireDate *string `json:"expire_date"`
}

type UpdateFireExtResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
}
