package main

import (
	"kaybee-auth/database"
	"kaybee-auth/router"
	"log"

	"github.com/gofiber/fiber/v3"
	"github.com/gofiber/fiber/v3/middleware/cors"
)

func main() {
	app := fiber.New()
	// restrict in production
	app.Use(cors.New(cors.Config{AllowOrigins: []string{"https://kaybee.local"}}))

	database.ConnectDB()

	router.SetupRoutes(app)
	log.Fatal(app.Listen("0.0.0.0:80"))
}
