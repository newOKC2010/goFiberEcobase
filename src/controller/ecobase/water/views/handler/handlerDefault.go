package handlerWater

import (
	utilsWater "go-fiber-ecobase/src/controller/ecobase/water/views/utils"
)

func SetDefaultPagination(query *utilsWater.DateRangeQuery) {
	if query.Page <= 0 {
		query.Page = 1
	}
	if query.Limit <= 0 {
		query.Limit = 10
	}
}
