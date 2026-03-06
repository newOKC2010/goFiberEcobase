package mainDeleteWaste

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	serviceDeleteWaste "go-fiber-ecobase/src/controller/ecobase/waste/delete/service"
	utilsDeleteWaste "go-fiber-ecobase/src/controller/ecobase/waste/delete/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func DeleteWasteData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsDeleteWaste.DeleteWasteResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var req utilsDeleteWaste.DeleteWasteRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsDeleteWaste.DeleteWasteResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if req.ID <= 0 {
			return c.Status(400).JSON(utilsDeleteWaste.DeleteWasteResponse{
				Success: false,
				Message: "id ต้องมากกว่า 0",
			})
		}

		err := serviceDeleteWaste.DeleteWasteRecord(db, req.ID, string(user.Role))
		if err != nil {
			log.Printf("❌ DeleteWasteData error: %v", err)
			return c.Status(400).JSON(utilsDeleteWaste.DeleteWasteResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.JSON(utilsDeleteWaste.DeleteWasteResponse{
			Success: true,
			Message: "ลบข้อมูลสำเร็จ",
		})
	}
}
