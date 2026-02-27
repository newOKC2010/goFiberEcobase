package mainAddWater

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerAdd "go-fiber-ecobase/src/controller/ecobase/water/add/handler"
	serviceAdd "go-fiber-ecobase/src/controller/ecobase/water/add/service"
	utilsAdd "go-fiber-ecobase/src/controller/ecobase/water/add/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func AddEcobaseData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsAdd.AddResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var req utilsAdd.AddRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsAdd.AddResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if err := handlerAdd.ValidateAddRequest(req); err != nil {
			return c.Status(400).JSON(utilsAdd.AddResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		id, err := serviceAdd.AddEcobaseData(db, int(user.ID), req)
		if err != nil {
			log.Printf("❌ AddEcobaseData error: %v", err)
			return c.Status(500).JSON(utilsAdd.AddResponse{
				Success: false,
				Message: "เกิดข้อผิดพลาดในการบันทึกข้อมูล",
			})
		}

		return c.Status(201).JSON(utilsAdd.AddResponse{
			Success: true,
			Message: "บันทึกข้อมูลสำเร็จ",
			ID:      &id,
		})
	}
}
