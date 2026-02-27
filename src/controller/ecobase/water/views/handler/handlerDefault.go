package handlerWater

import (
	"time"

	utilsWater "go-fiber-ecobase/src/controller/ecobase/water/views/utils"
)

func SetDefaultDateIfNeeded(query *utilsWater.DateRangeQuery) {
	today := time.Now().Format("2006-01-02")

	hasDate := query.StartDate != "" || query.EndDate != ""

	if !hasDate {
		query.StartDate = today
		query.EndDate = today
	}
}

func SetDefaultPagination(query *utilsWater.DateRangeQuery) {
	if query.Page <= 0 {
		query.Page = 1
	}
	if query.Limit <= 0 {
		query.Limit = 10
	}
}
