package mainAddWaste

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerAddWaste "go-fiber-ecobase/src/controller/ecobase/waste/add/handler"
	serviceAddWaste "go-fiber-ecobase/src/controller/ecobase/waste/add/service"
	utilsAddWaste "go-fiber-ecobase/src/controller/ecobase/waste/add/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func AddWasteData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsAddWaste.AddWasteResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var req utilsAddWaste.AddWasteRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsAddWaste.AddWasteResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if err := handlerAddWaste.ValidateWasteData(req); err != nil {
			return c.Status(400).JSON(utilsAddWaste.AddWasteResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		id, err := serviceAddWaste.AddWasteRecord(db, int(user.ID), req.WasteTypeID, req.Amount, req.RecordDate)
		if err != nil {
			log.Printf("❌ AddWasteData error: %v", err)
			return c.Status(400).JSON(utilsAddWaste.AddWasteResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.Status(201).JSON(utilsAddWaste.AddWasteResponse{
			Success: true,
			Message: "บันทึกข้อมูลสำเร็จ",
			ID:      &id,
		})
	}
}
