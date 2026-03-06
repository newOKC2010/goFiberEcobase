package routes

import (
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	mainWasteDashboard "go-fiber-ecobase/src/controller/ecobase/waste/dashboard"
	mainDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard"
	middleware "go-fiber-ecobase/src/middleware"
	ratelimit "go-fiber-ecobase/src/middleware/rateLimit"
)

func SetupDashboardRoutes(app fiber.Router, db *bun.DB) {
	//dashboard water
	prefix := app.Group("/dashboard-water")

	prefix.Get("/average", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(30, 1*time.Minute), mainDashboard.GetDashboard(db))
	prefix.Get("/sum", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(30, 1*time.Minute), mainDashboard.GetSum(db))
	prefix.Get("/daily", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(30, 1*time.Minute), mainDashboard.GetDaily(db))
	prefix.Get("/status", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(30, 1*time.Minute), mainDashboard.GetStatus(db))

	//dashboard waste
	prefixWaste := app.Group("/dashboard-waste")

	prefixWaste.Get("/sum", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(30, 1*time.Minute), mainWasteDashboard.GetWasteDashboard(db))
}
