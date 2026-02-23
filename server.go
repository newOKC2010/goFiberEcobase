package main

import (
	"log"

	"github.com/gofiber/fiber/v2"

	cors "go-fiber-ecobase/src/controller/cors"
	conn "go-fiber-ecobase/src/database/connection"
	loadenv "go-fiber-ecobase/src/loadenv"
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

	if err := app.Listen(":" + port); err != nil {
		log.Fatal(err)
	}
}
