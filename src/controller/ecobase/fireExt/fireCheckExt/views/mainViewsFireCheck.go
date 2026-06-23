package mainViewsFireCheck

import (
	"log"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerFireCheckViews "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/views/handler"
	serviceFireCheckViews "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/views/service"
	utilsFireCheckViews "go-fiber-ecobase/src/controller/ecobase/fireExt/fireCheckExt/views/utils"
)

func GetFireCheckViews(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		var query utilsFireCheckViews.QueryParams
		if err := c.QueryParser(&query); err != nil {
			return c.Status(400).JSON(utilsFireCheckViews.ViewsResponse{
				Success: false,
				Message: "รูปแบบ query ไม่ถูกต้อง",
			})
		}

		handlerFireCheckViews.SetDefaultPagination(&query)

		if query.StartDate != "" {
			if _, err := time.Parse("2006-01-02", query.StartDate); err != nil {
				return c.Status(400).JSON(utilsFireCheckViews.ViewsResponse{
					Success: false,
					Message: "รูปแบบ start_date ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD",
				})
			}
		}

		if query.EndDate != "" {
			if _, err := time.Parse("2006-01-02", query.EndDate); err != nil {
				return c.Status(400).JSON(utilsFireCheckViews.ViewsResponse{
					Success: false,
					Message: "รูปแบบ end_date ไม่ถูกต้อง ต้องเป็น YYYY-MM-DD",
				})
			}
		}

		data, total, err := serviceFireCheckViews.GetAllFireCheckData(db, query.ExtinguisherID, query.Page, query.Limit, query.StartDate, query.EndDate)
		if err != nil {
			log.Printf("❌ GetFireCheckViews error: %v", err)
			return c.Status(500).JSON(utilsFireCheckViews.ViewsResponse{
				Success: false,
				Message: "เกิดข้อผิดพลาดในการดึงข้อมูล",
			})
		}

		if len(data) == 0 {
			return c.Status(404).JSON(utilsFireCheckViews.ViewsResponse{
				Success: false,
				Message: "ไม่พบข้อมูล",
			})
		}

		totalPages := (total + query.Limit - 1) / query.Limit
		return c.JSON(utilsFireCheckViews.ViewsResponse{
			Success:     true,
			Message:     "ดึงข้อมูลสำเร็จ",
			Data:        &data,
			TotalCount:  &total,
			TotalPages:  &totalPages,
			CurrentPage: &query.Page,
		})
	}
}
