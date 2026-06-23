package routes

import (
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	mainAddFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/add"
	mainDeleteFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/delete"
	mainUpdateFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/update"
	mainViewsFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/views"
	mainAddFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/add"
	mainDeleteFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/delete"
	mainUpdateFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/update"
	mainViewsFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/views"
	mainQRCodeFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/qrcode"
	mainAddWaste "go-fiber-ecobase/src/controller/ecobase/waste/add"
	mainDeleteWaste "go-fiber-ecobase/src/controller/ecobase/waste/delete"
	mainUpdateWaste "go-fiber-ecobase/src/controller/ecobase/waste/update"
	mainViewsWaste "go-fiber-ecobase/src/controller/ecobase/waste/views"
	mainAddWater "go-fiber-ecobase/src/controller/ecobase/water/add"
	mainDeleteWater "go-fiber-ecobase/src/controller/ecobase/water/delete"
	mainUpdateWater "go-fiber-ecobase/src/controller/ecobase/water/update"
	mainViewsWater "go-fiber-ecobase/src/controller/ecobase/water/views"
	middleware "go-fiber-ecobase/src/middleware"
	ratelimit "go-fiber-ecobase/src/middleware/rateLimit"
)

func SetupEcobaseRoutes(app fiber.Router, db *bun.DB) {
	// water
	prefix := app.Group("/ecobase-water")

	prefix.Get("/views", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(100, 1*time.Minute), mainViewsWater.GetEcobaseViews(db))
	prefix.Post("/add", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainAddWater.AddEcobaseData(db))
	prefix.Put("/update", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainUpdateWater.UpdateEcobaseData(db))
	prefix.Delete("/delete", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainDeleteWater.DeleteEcobaseData(db))

	// waste
	prefixWaste := app.Group("/ecobase-waste")

	prefixWaste.Get("/views", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(100, 1*time.Minute), mainViewsWaste.GetWasteViews(db))
	prefixWaste.Post("/add", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainAddWaste.AddWasteData(db))
	prefixWaste.Put("/update", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainUpdateWaste.UpdateWasteData(db))
	prefixWaste.Delete("/delete", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainDeleteWaste.DeleteWasteData(db))

	// fire extinguisher check
	prefixFireCheck := app.Group("/ecobase-fire-check")

	prefixFireCheck.Get("/views", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(100, 1*time.Minute), mainViewsFireCheck.GetFireCheckViews(db))
	prefixFireCheck.Post("/add", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainAddFireCheck.AddFireCheckData(db))
	prefixFireCheck.Put("/update", middleware.AuthGuards(db, []string{"admin", "super_admin"}), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainUpdateFireCheck.UpdateFireCheckData(db))
	prefixFireCheck.Delete("/delete", middleware.AuthGuards(db, []string{"admin", "super_admin"}), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainDeleteFireCheck.DeleteFireCheckData(db))

	// fire extinguisher
	prefixFireExt := app.Group("/ecobase-fire-ext")

	prefixFireExt.Get("/views", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(100, 1*time.Minute), mainViewsFireExt.GetFireExtViews(db))
	prefixFireExt.Post("/add", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainAddFireExt.AddFireExtData(db))
	prefixFireExt.Put("/update", middleware.AuthGuards(db, []string{"admin", "super_admin"}), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainUpdateFireExt.UpdateFireExtData(db))
	prefixFireExt.Delete("/delete", middleware.AuthGuards(db, []string{"admin", "super_admin"}), ratelimit.RateLimitByUsers(20, 1*time.Minute), mainDeleteFireExt.DeleteFireExtData(db))
	prefixFireExt.Get("/:id/qrcode", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(50, 1*time.Minute), mainQRCodeFireExt.GetFireExtQRCode(db))
}
