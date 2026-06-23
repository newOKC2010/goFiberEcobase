package handlerFireCheckViews

import (
	utilsFireCheckViews "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/views/utils"
)

func SetDefaultPagination(query *utilsFireCheckViews.QueryParams) {
	if query.Page <= 0 {
		query.Page = 1
	}
	if query.Limit <= 0 {
		query.Limit = 10
	}
}
