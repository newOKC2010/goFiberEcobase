package main

import (
	"log"

	"github.com/gofiber/fiber/v2"

	cors "go-fiber-ecobase/src/controller/cors"
	conn "go-fiber-ecobase/src/database/connection"
	loadenv "go-fiber-ecobase/src/loadenv"
	"go-fiber-ecobase/src/routes"
)

func main() {
	port := loadenv.LoadPort()
	if port == "" {
		log.Fatal("PORT is not set")
	}

	conn.ConnectDB()

	app := fiber.New()
	cors.CorsConfig(app)

	log.Printf("Server started on port: %s", port)

	routes.SetupAuthRoutes(app, conn.Db)
	routes.SetupEcobaseRoutes(app, conn.Db)
	routes.SetupDashboardRoutes(app, conn.Db)
	routes.SetupPublicRoutes(app, conn.Db)

	if err := app.Listen(":" + port); err != nil {
		log.Fatal(err)
	}
}
