package mainWasteDashboard

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	serviceWasteDashboard "go-fiber-ecobase/src/controller/ecobase/waste/dashboard/service"
	utilsWasteDashboard "go-fiber-ecobase/src/controller/ecobase/waste/dashboard/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func GetWasteDashboard(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsWasteDashboard.DashboardResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var query utilsWasteDashboard.DateRangeQuery
		if err := c.QueryParser(&query); err != nil {
			return c.Status(400).JSON(utilsWasteDashboard.DashboardResponse{
				Success: false,
				Message: "รูปแบบข้อมูลไม่ถูกต้อง",
			})
		}

		data, err := serviceWasteDashboard.GetWasteSumData(db, query.StartDate, query.EndDate)
		if err != nil {
			log.Printf("❌ GetWasteDashboard error: %v", err)
			return c.Status(500).JSON(utilsWasteDashboard.DashboardResponse{
				Success: false,
				Message: "เกิดข้อผิดพลาดในการดึงข้อมูล",
			})
		}

		if len(data) == 0 {
			return c.Status(404).JSON(utilsWasteDashboard.DashboardResponse{
				Success: false,
				Message: "ไม่พบข้อมูล",
			})
		}

		return c.JSON(utilsWasteDashboard.DashboardResponse{
			Success: true,
			Message: "ดึงข้อมูลสำเร็จ",
			Data:    &data,
		})
	}
}
