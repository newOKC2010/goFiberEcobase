package mainDeleteFireCheck

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	serviceDeleteFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/delete/service"
	utilsDeleteFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/delete/utils"
)

func DeleteFireCheckData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		var req utilsDeleteFireCheck.DeleteFireCheckRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsDeleteFireCheck.DeleteFireCheckResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if req.ID <= 0 {
			return c.Status(400).JSON(utilsDeleteFireCheck.DeleteFireCheckResponse{
				Success: false,
				Message: "id ต้องมากกว่า 0",
			})
		}

		if err := serviceDeleteFireCheck.DeleteFireCheckRecord(db, req.ID); err != nil {
			log.Printf("❌ DeleteFireCheckData error: %v", err)
			return c.Status(400).JSON(utilsDeleteFireCheck.DeleteFireCheckResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.JSON(utilsDeleteFireCheck.DeleteFireCheckResponse{
			Success: true,
			Message: "ลบข้อมูลสำเร็จ",
		})
	}
}
