package handlerWater

import (
	serviceWater "go-fiber-ecobase/src/controller/ecobase/water/views/service"
	utilsWater "go-fiber-ecobase/src/controller/ecobase/water/views/utils"
	middleware "go-fiber-ecobase/src/middleware"

	"github.com/uptrace/bun"
)

func GetEcobaseDataByRole(db *bun.DB, user *middleware.UserEcobaseInfo, query utilsWater.DateRangeQuery) ([]utilsWater.EcobaseData, int, error) {
	if user.Role == "admin" || user.Role == "super_admin" {
		return serviceWater.GetAllEcobaseData(db, query.StartDate, query.EndDate, query.StartTime, query.EndTime, query.Page, query.Limit)
	}

	return serviceWater.GetEcobaseDataByUser(db, int(user.ID), query.StartDate, query.EndDate, query.StartTime, query.EndTime, query.Page, query.Limit)
}
