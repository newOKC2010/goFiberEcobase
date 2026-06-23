package utilsAddFireCheck

type AddFireCheckRequest struct {
	ExtinguisherID int    `json:"extinguisher_id"`
	InspectedAt    string `json:"inspected_at"`
	HoseOk         *bool  `json:"hose_ok"`
	HandleOk       *bool  `json:"handle_ok"`
	BodyOk         *bool  `json:"body_ok"`
	GaugeOk        *bool  `json:"gauge_ok"`
	ObstructionOk  *bool  `json:"obstruction_ok"`
}

type AddFireCheckResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
	ID      *int   `json:"id,omitempty"`
}
