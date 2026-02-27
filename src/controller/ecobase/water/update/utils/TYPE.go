package utilsUpdate

type UpdateRequest struct {
	ID                    int      `json:"id"`
	CheckedDate           *string  `json:"checked_date,omitempty"`
	CheckedTime           *string  `json:"checked_time,omitempty"`
	ElectricityUsage      *float64 `json:"electricity_usage,omitempty"`
	WaterUsage            *float64 `json:"water_usage,omitempty"`
	WastewaterInflow      *float64 `json:"wastewater_inflow,omitempty"`
	WastewaterOutflow     *float64 `json:"wastewater_outflow,omitempty"`
	ChemicalUsage         *float64 `json:"chemical_usage,omitempty"`
	TreatmentSystemStatus *int     `json:"treatment_system_status_id,omitempty"`
	WaterPumpStatus       *int     `json:"water_pump_status_id,omitempty"`
	AeratorStatus         *int     `json:"aerator_status_id,omitempty"`
	WastewaterMixerStatus *int     `json:"wastewater_mixer_status_id,omitempty"`
	ChemicalMixerStatus   *int     `json:"chemical_mixer_status_id,omitempty"`
	SludgePumpStatus      *int     `json:"sludge_pump_status_id,omitempty"`
	PhValue               *float64 `json:"ph_value,omitempty"`
	SludgeRemoval         *float64 `json:"sludge_removal,omitempty"`
	ResidualChlorine      *float64 `json:"residual_chlorine,omitempty"`
}

type UpdateResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
}
