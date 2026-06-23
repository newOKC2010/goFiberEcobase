package mainPublicFireExt

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	servicePublicFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/public/service"
	utilsPublicFireExt "go-fiber-ecobase/src/controller/ecobase/fireExt/public/utils"
)

func GetFireExtPublic(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		code := c.Params("code")
		if code == "" {
			return c.Status(400).JSON(utilsPublicFireExt.PublicResponse{
				Success: false,
				Message: "กรุณาระบุรหัสถัง",
			})
		}

		data, err := servicePublicFireExt.GetFireExtByCode(db, code)
		if err != nil {
			log.Printf("❌ GetFireExtPublic error: %v", err)
			return c.Status(404).JSON(utilsPublicFireExt.PublicResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		return c.JSON(utilsPublicFireExt.PublicResponse{
			Success: true,
			Message: "ดึงข้อมูลสำเร็จ",
			Data:    data,
		})
	}
}
