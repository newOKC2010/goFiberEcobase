package mainUpdateWaste

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerUpdateWaste "go-fiber-ecobase/src/controller/ecobase/waste/update/handler"
	serviceUpdateWaste "go-fiber-ecobase/src/controller/ecobase/waste/update/service"
	utilsUpdateWaste "go-fiber-ecobase/src/controller/ecobase/waste/update/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func UpdateWasteData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsUpdateWaste.UpdateWasteResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var req utilsUpdateWaste.UpdateWasteRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsUpdateWaste.UpdateWasteResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if err := handlerUpdateWaste.ValidateUpdateData(req); err != nil {
			return c.Status(400).JSON(utilsUpdateWaste.UpdateWasteResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		err := serviceUpdateWaste.UpdateWasteAmount(db, req.ID, req.Amount, int(user.ID), string(user.Role))
		if err != nil {
			log.Printf("❌ UpdateWasteData error: %v", err)
			return c.Status(400).JSON(utilsUpdateWaste.UpdateWasteResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.JSON(utilsUpdateWaste.UpdateWasteResponse{
			Success: true,
			Message: "แก้ไขข้อมูลสำเร็จ",
		})
	}
}
