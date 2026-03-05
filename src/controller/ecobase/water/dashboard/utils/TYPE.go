package utilsDashboard

type DashboardQuery struct {
	StartDate string `query:"start_date"`
	EndDate   string `query:"end_date"`
	StartTime string `query:"start_time"`
	EndTime   string `query:"end_time"`
}

type AverageData struct {
	ElectricityUsage  *float64 `bun:"electricity_usage_avg" json:"electricity_usage_avg"`
	WaterUsage        *float64 `bun:"water_usage_avg" json:"water_usage_avg"`
	WastewaterInflow  *float64 `bun:"wastewater_inflow_avg" json:"wastewater_inflow_avg"`
	WastewaterOutflow *float64 `bun:"wastewater_outflow_avg" json:"wastewater_outflow_avg"`
	ChemicalUsage     *float64 `bun:"chemical_usage_avg" json:"chemical_usage_avg"`
	PhValue           *float64 `bun:"ph_value_avg" json:"ph_value_avg"`
	SludgeRemoval     *float64 `bun:"sludge_removal_avg" json:"sludge_removal_avg"`
	ResidualChlorine  *float64 `bun:"residual_chlorine_avg" json:"residual_chlorine_avg"`
}

type SumData struct {
	ElectricityUsage  *float64 `bun:"electricity_usage_sum" json:"electricity_usage_sum"`
	WaterUsage        *float64 `bun:"water_usage_sum" json:"water_usage_sum"`
	WastewaterInflow  *float64 `bun:"wastewater_inflow_sum" json:"wastewater_inflow_sum"`
	WastewaterOutflow *float64 `bun:"wastewater_outflow_sum" json:"wastewater_outflow_sum"`
	ChemicalUsage     *float64 `bun:"chemical_usage_sum" json:"chemical_usage_sum"`
	SludgeRemoval     *float64 `bun:"sludge_removal_sum" json:"sludge_removal_sum"`
}

type MonthlySumData struct {
	Year              int      `bun:"year" json:"year"`
	Month             int      `bun:"month" json:"month"`
	ElectricityUsage  *float64 `bun:"electricity_usage_sum" json:"electricity_usage_sum"`
	WaterUsage        *float64 `bun:"water_usage_sum" json:"water_usage_sum"`
	WastewaterInflow  *float64 `bun:"wastewater_inflow_sum" json:"wastewater_inflow_sum"`
	WastewaterOutflow *float64 `bun:"wastewater_outflow_sum" json:"wastewater_outflow_sum"`
	ChemicalUsage     *float64 `bun:"chemical_usage_sum" json:"chemical_usage_sum"`
	SludgeRemoval     *float64 `bun:"sludge_removal_sum" json:"sludge_removal_sum"`
}

type DailyData struct {
	Year                      int      `bun:"year" json:"year"`
	Month                     int      `bun:"month" json:"month"`
	Day                       int      `bun:"day" json:"day"`
	ElectricityUsage          *float64 `bun:"electricity_usage_sum" json:"electricity_usage_sum"`
	WaterUsage                *float64 `bun:"water_usage_sum" json:"water_usage_sum"`
	WastewaterInflow          *float64 `bun:"wastewater_inflow_sum" json:"wastewater_inflow_sum"`
	WastewaterOutflow         *float64 `bun:"wastewater_outflow_sum" json:"wastewater_outflow_sum"`
	ChemicalUsage             *float64 `bun:"chemical_usage_sum" json:"chemical_usage_sum"`
	SludgeRemoval             *float64 `bun:"sludge_removal_sum" json:"sludge_removal_sum"`
	TreatmentSystemStatusName *string  `bun:"treatment_system_status_name" json:"treatment_system_status_name"`
	WaterPumpStatusName       *string  `bun:"water_pump_status_name" json:"water_pump_status_name"`
	AeratorStatusName         *string  `bun:"aerator_status_name" json:"aerator_status_name"`
	WastewaterMixerStatusName *string  `bun:"wastewater_mixer_status_name" json:"wastewater_mixer_status_name"`
	ChemicalMixerStatusName   *string  `bun:"chemical_mixer_status_name" json:"chemical_mixer_status_name"`
	SludgePumpStatusName      *string  `bun:"sludge_pump_status_name" json:"sludge_pump_status_name"`
}

type DashboardResponse struct {
	Success bool         `json:"success"`
	Message string       `json:"message"`
	Data    *AverageData `json:"data,omitempty"`
}

type SumResponse struct {
	Success bool             `json:"success"`
	Message string           `json:"message"`
	Data    []MonthlySumData `json:"data,omitempty"`
}

type DailyResponse struct {
	Success bool        `json:"success"`
	Message string      `json:"message"`
	Data    []DailyData `json:"data,omitempty"`
}

type StatusCount struct {
	Normal      *float64 `json:"normal"`
	Abnormal    *float64 `json:"abnormal"`
	Maintenance *float64 `json:"maintenance"`
	NotInUse    *float64 `json:"not_in_use"`
	None        *float64 `json:"none"`
}

type StatusPercentageData struct {
	TreatmentSystem *StatusCount `json:"treatment_system"`
	WaterPump       *StatusCount `json:"water_pump"`
	Aerator         *StatusCount `json:"aerator"`
	WastewaterMixer *StatusCount `json:"wastewater_mixer"`
	ChemicalMixer   *StatusCount `json:"chemical_mixer"`
	SludgePump      *StatusCount `json:"sludge_pump"`
}

type StatusResponse struct {
	Success bool                  `json:"success"`
	Message string                `json:"message"`
	Data    *StatusPercentageData `json:"data,omitempty"`
}
