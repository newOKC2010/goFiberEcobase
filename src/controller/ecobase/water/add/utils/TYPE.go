package utilsAdd

type AddRequest struct {
	CheckedDate           string   `json:"checked_date"`
	CheckedTime           string   `json:"checked_time"`
	ElectricityUsage      *float64 `json:"electricity_usage"`
	WaterUsage            *float64 `json:"water_usage"`
	WastewaterInflow      *float64 `json:"wastewater_inflow"`
	WastewaterOutflow     *float64 `json:"wastewater_outflow"`
	ChemicalUsage         *float64 `json:"chemical_usage"`
	TreatmentSystemStatus *int     `json:"treatment_system_status_id"`
	WaterPumpStatus       *int     `json:"water_pump_status_id"`
	AeratorStatus         *int     `json:"aerator_status_id"`
	WastewaterMixerStatus *int     `json:"wastewater_mixer_status_id"`
	ChemicalMixerStatus   *int     `json:"chemical_mixer_status_id"`
	SludgePumpStatus      *int     `json:"sludge_pump_status_id"`
	PhValue               *float64 `json:"ph_value"`
	SludgeRemoval         *float64 `json:"sludge_removal"`
	ResidualChlorine      *float64 `json:"residual_chlorine"`
}

type AddResponse struct {
	Success bool   `json:"success"`
	Message string `json:"message"`
	ID      *int   `json:"id,omitempty"`
}
