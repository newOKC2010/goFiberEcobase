package handlerDashboard

import (
	"time"

	utilsDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard/utils"
)

func SetDefaultDateIfNeeded(query *utilsDashboard.DashboardQuery) {
	today := time.Now().Format("2006-01-02")

	hasDate := query.StartDate != "" || query.EndDate != ""

	if !hasDate {
		query.StartDate = today
		query.EndDate = today
	}
}
