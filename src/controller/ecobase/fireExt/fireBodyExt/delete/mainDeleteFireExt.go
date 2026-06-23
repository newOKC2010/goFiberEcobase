package mainDeleteFireExt

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	serviceDeleteFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/delete/service"
	utilsDeleteFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/delete/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func DeleteFireExtData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsDeleteFireExt.DeleteFireExtResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var req utilsDeleteFireExt.DeleteFireExtRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsDeleteFireExt.DeleteFireExtResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if req.ID <= 0 {
			return c.Status(400).JSON(utilsDeleteFireExt.DeleteFireExtResponse{
				Success: false,
				Message: "id ต้องมากกว่า 0",
			})
		}

		err := serviceDeleteFireExt.DeleteFireExtRecord(db, req.ID)
		if err != nil {
			log.Printf("❌ DeleteFireExtData error: %v", err)
			return c.Status(400).JSON(utilsDeleteFireExt.DeleteFireExtResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.JSON(utilsDeleteFireExt.DeleteFireExtResponse{
			Success: true,
			Message: "ลบข้อมูลสำเร็จ",
		})
	}
}
