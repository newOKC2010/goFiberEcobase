package utilsWater

import "time"

type EcobaseData struct {
	ID                    int       `json:"id"`
	CheckedBy             int       `json:"checked_by"`
	CheckedDate           string    `json:"checked_date"`
	CheckedTime           string    `json:"checked_time"`
	ElectricityUsage      *float64  `json:"electricity_usage"`
	WaterUsage            *float64  `json:"water_usage"`
	WastewaterInflow      *float64  `json:"wastewater_inflow"`
	WastewaterOutflow     *float64  `json:"wastewater_outflow"`
	ChemicalUsage         *float64  `json:"chemical_usage"`
	TreatmentSystemStatus *string   `json:"treatment_system_status"`
	WaterPumpStatus       *string   `json:"water_pump_status"`
	AeratorStatus         *string   `json:"aerator_status"`
	WastewaterMixerStatus *string   `json:"wastewater_mixer_status"`
	ChemicalMixerStatus   *string   `json:"chemical_mixer_status"`
	SludgePumpStatus      *string   `json:"sludge_pump_status"`
	PhValue               *float64  `json:"ph_value"`
	SludgeRemoval         *float64  `json:"sludge_removal"`
	ResidualChlorine      *float64  `json:"residual_chlorine"`
	CreatedAt             time.Time `json:"created_at"`
	UpdatedAt             time.Time `json:"updated_at"`
}

type DateRangeQuery struct {
	StartDate string `query:"start_date"`
	EndDate   string `query:"end_date"`
	StartTime string `query:"start_time"`
	EndTime   string `query:"end_time"`
	Page      int    `query:"page"`
	Limit     int    `query:"limit"`
}

type ViewsResponse struct {
	Success     bool           `json:"success"`
	Message     string         `json:"message"`
	Data        *[]EcobaseData `json:"data,omitempty"`
	TotalCount  *int           `json:"total_count,omitempty"`
	TotalPages  *int           `json:"total_pages,omitempty"`
	CurrentPage *int           `json:"current_page,omitempty"`
}
