package handlerWasteViews

import (
	utilsWasteViews "go-fiber-ecobase/src/controller/ecobase/waste/views/utils"
)

func SetDefaultPagination(query *utilsWasteViews.QueryParams) {
	if query.Page <= 0 {
		query.Page = 1
	}
	if query.Limit <= 0 {
		query.Limit = 10
	}
}
