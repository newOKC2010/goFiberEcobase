package mainAddFireCheck

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerAddFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/add/handler"
	serviceAddFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/add/service"
	utilsAddFireCheck "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/add/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func AddFireCheckData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsAddFireCheck.AddFireCheckResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var req utilsAddFireCheck.AddFireCheckRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsAddFireCheck.AddFireCheckResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if err := handlerAddFireCheck.ValidateFireCheckData(req); err != nil {
			return c.Status(400).JSON(utilsAddFireCheck.AddFireCheckResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		id, err := serviceAddFireCheck.AddFireCheckRecord(db, req, user.ID)
		if err != nil {
			log.Printf("❌ AddFireCheckData error: %v", err)
			return c.Status(400).JSON(utilsAddFireCheck.AddFireCheckResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.Status(201).JSON(utilsAddFireCheck.AddFireCheckResponse{
			Success: true,
			Message: "บันทึกข้อมูลการตรวจสอบสำเร็จ",
			ID:      &id,
		})
	}
}
