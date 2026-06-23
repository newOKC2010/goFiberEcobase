package utilsAddFireExt

type AddFireExtRequest struct {
	Code       string  `json:"code"`
	Location   string  `json:"location"`
	Type       *string `json:"type"`
	MfgDate    *string `json:"mfg_date"`
	ExpireDate *string `json:"expire_date"`
}

type AddFireExtResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
	ID      *int   `json:"id,omitempty"`
}
