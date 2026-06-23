package utilsUpdateFireCheck

type UpdateFireCheckRequest struct {
	ID            int     `json:"id"`
	InspectedAt   *string `json:"inspected_at"`
	HoseOk        *bool   `json:"hose_ok"`
	HandleOk      *bool   `json:"handle_ok"`
	BodyOk        *bool   `json:"body_ok"`
	GaugeOk       *bool   `json:"gauge_ok"`
	ObstructionOk *bool   `json:"obstruction_ok"`
}

type UpdateFireCheckResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
}
