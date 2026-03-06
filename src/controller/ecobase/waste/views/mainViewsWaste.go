package mainViewsWaste

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerWasteViews "go-fiber-ecobase/src/controller/ecobase/waste/views/handler"
	utilsWasteViews "go-fiber-ecobase/src/controller/ecobase/waste/views/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func GetWasteViews(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsWasteViews.ViewsResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var query utilsWasteViews.QueryParams
		if err := c.QueryParser(&query); err != nil {
			return c.Status(400).JSON(utilsWasteViews.ViewsResponse{
				Success: false,
				Message: "รูปแบบ query ไม่ถูกต้อง",
			})
		}

		handlerWasteViews.SetDefaultDateIfNeeded(&query)
		handlerWasteViews.SetDefaultPagination(&query)

		if err := handlerWasteViews.ValidateDateRange(query); err != nil {
			return c.Status(400).JSON(utilsWasteViews.ViewsResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		data, total, err := handlerWasteViews.GetWasteDataByRole(db, user, query)
		if err != nil {
			log.Printf("❌ GetWasteViews error: %v", err)
			return c.Status(500).JSON(utilsWasteViews.ViewsResponse{
				Success: false,
				Message: "เกิดข้อผิดพลาดในการดึงข้อมูล",
			})
		}

		if len(data) == 0 {
			return c.Status(404).JSON(utilsWasteViews.ViewsResponse{
				Success: false,
				Message: "ไม่พบข้อมูล",
			})
		}

		totalPages := (total + query.Limit - 1) / query.Limit
		return c.JSON(utilsWasteViews.ViewsResponse{
			Success:     true,
			Message:     "ดึงข้อมูลสำเร็จ",
			Data:        &data,
			TotalCount:  &total,
			TotalPages:  &totalPages,
			CurrentPage: &query.Page,
		})
	}
}
