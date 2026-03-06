package utilsWasteDashboard

type DateRangeQuery struct {
	StartDate string `query:"start_date"`
	EndDate   string `query:"end_date"`
}

type WasteSumData struct {
	Year            int     `json:"year"`
	Month           int     `json:"month"`
	WasteGeneralSum float64 `json:"waste_general_sum"`
	WasteRecycleSum float64 `json:"waste_recycle_sum"`
	WasteDangerSum  float64 `json:"waste_danger_sum"`
	WasteInjectSum  float64 `json:"waste_inject_sum"`
}

type DashboardResponse struct {
	Success bool            `json:"success"`
	Message string          `json:"message"`
	Data    *[]WasteSumData `json:"data,omitempty"`
}
