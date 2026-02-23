package routes

import (
	loginMain "go-fiber-ecobase/src/controller/auth/login"
	registerMain "go-fiber-ecobase/src/controller/auth/register"
	middleware "go-fiber-ecobase/src/middleware"
	_ "go-fiber-ecobase/src/middleware/rateLimit"
	ratelimit "go-fiber-ecobase/src/middleware/rateLimit"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"
)

func SetupAuthRoutes(app fiber.Router, db *bun.DB) {
	prefix := app.Group("/auth")

	prefix.Post("/req", ratelimit.RateLimitByEmail(10, 10*time.Minute), loginMain.RequestOTP(db))
	prefix.Post("/verify", ratelimit.RateLimitByEmail(10, 10*time.Minute), loginMain.VerifyOTP(db))
	prefix.Post("/register", ratelimit.RateLimitByIP(5, 10*time.Minute), registerMain.Register(db))
	prefix.Get("/status", middleware.AuthGuards(db, nil), func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		return c.JSON(struct {
			Success bool                        `json:"success"`
			User    *middleware.UserEcobaseInfo `json:"user"`
		}{
			Success: true,
			User:    user,
		})
	})

}
