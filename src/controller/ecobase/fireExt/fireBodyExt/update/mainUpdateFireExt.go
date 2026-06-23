package mainUpdateFireExt

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerUpdateFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/update/handler"
	serviceUpdateFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/update/service"
	utilsUpdateFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/update/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func UpdateFireExtData(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsUpdateFireExt.UpdateFireExtResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var req utilsUpdateFireExt.UpdateFireExtRequest
		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(utilsUpdateFireExt.UpdateFireExtResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		if err := handlerUpdateFireExt.ValidateUpdateData(req); err != nil {
			return c.Status(400).JSON(utilsUpdateFireExt.UpdateFireExtResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		err := serviceUpdateFireExt.UpdateFireExtRecord(db, req)
		if err != nil {
			log.Printf("❌ UpdateFireExtData error: %v", err)
			return c.Status(400).JSON(utilsUpdateFireExt.UpdateFireExtResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.JSON(utilsUpdateFireExt.UpdateFireExtResponse{
			Success: true,
			Message: "แก้ไขข้อมูลสำเร็จ",
		})
	}
}
