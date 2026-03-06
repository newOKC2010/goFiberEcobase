package handlerWasteViews

import (
	"github.com/uptrace/bun"

	serviceWasteViews "go-fiber-ecobase/src/controller/ecobase/waste/views/service"
	utilsWasteViews "go-fiber-ecobase/src/controller/ecobase/waste/views/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func GetWasteDataByRole(db *bun.DB, user *middleware.UserEcobaseInfo, query utilsWasteViews.QueryParams) ([]utilsWasteViews.WasteData, int, error) {
	if user.Role == "admin" || user.Role == "super_admin" {
		return serviceWasteViews.GetAllWasteData(db, query.StartDate, query.EndDate, query.Page, query.Limit)
	}

	return serviceWasteViews.GetWasteDataByUser(db, int(user.ID), query.StartDate, query.EndDate, query.Page, query.Limit)
}
