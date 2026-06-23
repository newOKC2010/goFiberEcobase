package handlerFireExtViews

import (
	utilsFireExtViews "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/views/utils"
)

func SetDefaultPagination(query *utilsFireExtViews.QueryParams) {
	if query.Page <= 0 {
		query.Page = 1
	}
	if query.Limit <= 0 {
		query.Limit = 10
	}
}
