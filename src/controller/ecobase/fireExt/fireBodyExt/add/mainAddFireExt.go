package addFireExt

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerAddFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/add/handler"
	serviceAddFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/add/service"
	utilsAddFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/add/utils"
)

func AddFireExtData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		var req utilsAddFireExt.AddFireExtRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsAddFireExt.AddFireExtResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if err := handlerAddFireExt.ValidateFireExtData(req); err != nil {
			return c.Status(400).JSON(utilsAddFireExt.AddFireExtResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		id, err := serviceAddFireExt.AddFireExtRecord(db, req)
		if err != nil {
			log.Printf("❌ AddFireExtData error: %v", err)
			return c.Status(400).JSON(utilsAddFireExt.AddFireExtResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.Status(201).JSON(utilsAddFireExt.AddFireExtResponse{
			Success: true,
			Message: "บันทึกข้อมูลถังดับเพลิงสำเร็จ",
			ID:      &id,
		})
	}
}
