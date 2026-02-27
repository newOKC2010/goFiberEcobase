package mainViewsWater

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerWater "go-fiber-ecobase/src/controller/ecobase/water/views/handler"
	utilsWater "go-fiber-ecobase/src/controller/ecobase/water/views/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func GetEcobaseViews(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsWater.ViewsResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var query utilsWater.DateRangeQuery
		if err := c.QueryParser(&query); err != nil {
			return c.Status(400).JSON(utilsWater.ViewsResponse{
				Success: false,
				Message: "รูปแบบ query ไม่ถูกต้อง",
			})
		}

		handlerWater.SetDefaultDateIfNeeded(&query)
		handlerWater.SetDefaultPagination(&query)

		if err := handlerWater.ValidateDateRange(query); err != nil {
			return c.Status(400).JSON(utilsWater.ViewsResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		data, total, err := handlerWater.GetEcobaseDataByRole(db, user, query)
		if err != nil {
			log.Printf("❌ GetEcobaseViews error: %v", err)
			return c.Status(500).JSON(utilsWater.ViewsResponse{
				Success: false,
				Message: "เกิดข้อผิดพลาดในการดึงข้อมูล",
			})
		}

		if len(data) == 0 {
			return c.Status(404).JSON(utilsWater.ViewsResponse{
				Success: false,
				Message: "ไม่พบข้อมูล",
			})
		}

		totalPages := (total + query.Limit - 1) / query.Limit
		return c.JSON(utilsWater.ViewsResponse{
			Success:     true,
			Message:     "ดึงข้อมูลสำเร็จ",
			Data:        &data,
			TotalCount:  &total,
			TotalPages:  &totalPages,
			CurrentPage: &query.Page,
		})
	}
}
