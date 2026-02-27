package routes

import (
	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	mainViewsWater "go-fiber-ecobase/src/controller/ecobase/water/views"
	middleware "go-fiber-ecobase/src/middleware"
	ratelimit "go-fiber-ecobase/src/middleware/rateLimit"
	"time"
)

func SetupEcobaseRoutes(app fiber.Router, db *bun.DB) {
	prefix := app.Group("/ecobase")

	prefix.Get("/views", middleware.AuthGuards(db, nil), ratelimit.RateLimitByUsers(30, 1*time.Minute), mainViewsWater.GetEcobaseViews(db))
}
