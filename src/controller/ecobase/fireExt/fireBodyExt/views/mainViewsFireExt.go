package mainViewsFireExt

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerFireExtViews "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/views/handler"
	utilsFireExtViews "go-fiber-ecobase/src/controller/ecobase/fireExt/fireBodyExt/views/utils"
)

func GetFireExtViews(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		var query utilsFireExtViews.QueryParams
		if err := c.QueryParser(&query); err != nil {
			return c.Status(400).JSON(utilsFireExtViews.ViewsResponse{
				Success: false,
				Message: "รูปแบบ query ไม่ถูกต้อง",
			})
		}

		handlerFireExtViews.SetDefaultPagination(&query)

		data, total, err := handlerFireExtViews.GetFireExtData(db, query)
		if err != nil {
			log.Printf("❌ GetFireExtViews error: %v", err)
			return c.Status(500).JSON(utilsFireExtViews.ViewsResponse{
				Success: false,
				Message: "เกิดข้อผิดพลาดในการดึงข้อมูล",
			})
		}

		if len(data) == 0 {
			return c.Status(404).JSON(utilsFireExtViews.ViewsResponse{
				Success: false,
				Message: "ไม่พบข้อมูล",
			})
		}

		totalPages := (total + query.Limit - 1) / query.Limit
		return c.JSON(utilsFireExtViews.ViewsResponse{
			Success:     true,
			Message:     "ดึงข้อมูลสำเร็จ",
			Data:        &data,
			TotalCount:  &total,
			TotalPages:  &totalPages,
			CurrentPage: &query.Page,
		})
	}
}
