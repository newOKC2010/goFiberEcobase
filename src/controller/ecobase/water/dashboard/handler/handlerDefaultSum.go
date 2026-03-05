package handlerDashboard

import (
	"time"

	utilsDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard/utils"
)

func SetDefaultYearIfNeeded(query *utilsDashboard.DashboardQuery) {
	hasDate := query.StartDate != "" || query.EndDate != ""

	if !hasDate {
		currentYear := time.Now().Year()
		query.StartDate = time.Date(currentYear, 1, 1, 0, 0, 0, 0, time.UTC).Format("2006-01-02")
		query.EndDate = time.Date(currentYear, 12, 31, 0, 0, 0, 0, time.UTC).Format("2006-01-02")
	}
}
