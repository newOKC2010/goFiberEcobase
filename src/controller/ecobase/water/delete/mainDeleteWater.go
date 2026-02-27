package mainDeleteWater

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerDelete "go-fiber-ecobase/src/controller/ecobase/water/delete/handler"
	serviceDelete "go-fiber-ecobase/src/controller/ecobase/water/delete/service"
	utilsDelete "go-fiber-ecobase/src/controller/ecobase/water/delete/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func DeleteEcobaseData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsDelete.DeleteResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var req utilsDelete.DeleteRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsDelete.DeleteResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if err := handlerDelete.ValidateDeleteRequest(req); err != nil {
			return c.Status(400).JSON(utilsDelete.DeleteResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		err := serviceDelete.DeleteEcobaseData(db, int(user.ID), user.Role, req.ID)
		if err != nil {
			log.Printf("❌ DeleteEcobaseData error: %v", err)
			return c.Status(500).JSON(utilsDelete.DeleteResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.JSON(utilsDelete.DeleteResponse{
			Success: true,
			Message: "ลบข้อมูลสำเร็จ",
		})
	}
}
