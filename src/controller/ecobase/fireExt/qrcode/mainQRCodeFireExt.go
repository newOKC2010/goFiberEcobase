package mainQRCodeFireExt

import (
	"context"
	"fmt"
	"strconv"

	"github.com/gofiber/fiber/v2"
	"github.com/skip2/go-qrcode"
	"github.com/uptrace/bun"

	modelEcobase "go-fiber-ecobase/src/database/models/ecobase"
	loadenv "go-fiber-ecobase/src/loadenv"
)

func GetFireExtQRCode(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		idParam := c.Params("id")
		id, err := strconv.Atoi(idParam)
		if err != nil || id <= 0 {
			return c.Status(400).JSON(fiber.Map{
				"success": false,
				"message": "id ไม่ถูกต้อง",
			})
		}

		var record modelEcobase.FireExtinguisher
		err = db.NewSelect().
			Model(&record).
			Where("fe.id = ?", id).
			Where("fe.deleted_at IS NULL").
			Scan(context.Background())
		if err != nil {
			return c.Status(404).JSON(fiber.Map{
				"success": false,
				"message": "ไม่พบข้อมูลถังดับเพลิง",
			})
		}

		baseURL := loadenv.LoadFrontendURL()
		targetURL := fmt.Sprintf("%s/fire-Ext-public/%s", baseURL, record.Code)

		png, err := qrcode.Encode(targetURL, qrcode.Medium, 256)
		if err != nil {
			return c.Status(500).JSON(fiber.Map{
				"success": false,
				"message": "สร้าง QR Code ไม่สำเร็จ",
			})
		}

		c.Set("Content-Type", "image/png")
		c.Set("Content-Disposition", fmt.Sprintf(`inline; filename="qr-%s.png"`, record.Code))
		return c.Send(png)
	}
}
