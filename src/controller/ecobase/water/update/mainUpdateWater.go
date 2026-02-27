package mainUpdateWater

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerUpdate "go-fiber-ecobase/src/controller/ecobase/water/update/handler"
	serviceUpdate "go-fiber-ecobase/src/controller/ecobase/water/update/service"
	utilsUpdate "go-fiber-ecobase/src/controller/ecobase/water/update/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func UpdateEcobaseData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsUpdate.UpdateResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var req utilsUpdate.UpdateRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsUpdate.UpdateResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if err := handlerUpdate.ValidateUpdateRequest(req); err != nil {
			return c.Status(400).JSON(utilsUpdate.UpdateResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		err := serviceUpdate.UpdateEcobaseData(db, int(user.ID), user.Role, req)
		if err != nil {
			log.Printf("❌ UpdateEcobaseData error: %v", err)
			return c.Status(500).JSON(utilsUpdate.UpdateResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.JSON(utilsUpdate.UpdateResponse{
			Success: true,
			Message: "แก้ไขข้อมูลสำเร็จ",
		})
	}
}
