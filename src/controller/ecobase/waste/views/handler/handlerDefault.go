package handlerWasteViews

import (
	"time"

	utilsWasteViews "go-fiber-ecobase/src/controller/ecobase/waste/views/utils"
)

func SetDefaultDateIfNeeded(query *utilsWasteViews.QueryParams) {
	today := time.Now().Format("2006-01-02")

	hasDate := query.StartDate != "" || query.EndDate != ""

	if !hasDate {
		query.StartDate = today
		query.EndDate = today
	}
}

func SetDefaultPagination(query *utilsWasteViews.QueryParams) {
	if query.Page <= 0 {
		query.Page = 1
	}
	if query.Limit <= 0 {
		query.Limit = 10
	}
}
