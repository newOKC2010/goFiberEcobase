package mainUpdateFireCheck

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerUpdateFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/update/handler"
	serviceUpdateFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/update/service"
	utilsUpdateFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/update/utils"
)

func UpdateFireCheckData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		var req utilsUpdateFireCheck.UpdateFireCheckRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsUpdateFireCheck.UpdateFireCheckResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if err := handlerUpdateFireCheck.ValidateUpdateFireCheck(req); err != nil {
			return c.Status(400).JSON(utilsUpdateFireCheck.UpdateFireCheckResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		if err := serviceUpdateFireCheck.UpdateFireCheckRecord(db, req); err != nil {
			log.Printf("❌ UpdateFireCheckData error: %v", err)
			return c.Status(400).JSON(utilsUpdateFireCheck.UpdateFireCheckResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.JSON(utilsUpdateFireCheck.UpdateFireCheckResponse{
			Success: true,
			Message: "อัปเดตข้อมูลสำเร็จ",
		})
	}
}
