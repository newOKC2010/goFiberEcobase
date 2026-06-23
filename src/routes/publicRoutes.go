package routes

import (
	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	mainPublicFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/public"
)

func SetupPublicRoutes(app *fiber.App, db *bun.DB) {
	public := app.Group("/public")

	public.Get("/fire-ext/:code", mainPublicFireExt.GetFireExtPublic(db))
}
