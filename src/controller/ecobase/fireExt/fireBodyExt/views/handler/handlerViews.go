package handlerFireExtViews

import (
	"github.com/uptrace/bun"

	serviceFireExtViews "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/views/service"
	utilsFireExtViews "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/views/utils"
)

func GetFireExtData(db *bun.DB, query utilsFireExtViews.QueryParams) ([]utilsFireExtViews.FireExtData, int, error) {
	return serviceFireExtViews.GetAllFireExtData(db, query.Page, query.Limit)
}
