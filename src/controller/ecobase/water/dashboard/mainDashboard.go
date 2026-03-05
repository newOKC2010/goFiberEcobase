package mainDashboard

import (
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/uptrace/bun"

	handlerDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard/handler"
	serviceDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard/service"
	utilsDashboard "go-fiber-ecobase/src/controller/ecobase/water/dashboard/utils"
	middleware "go-fiber-ecobase/src/middleware"
)

func GetDashboard(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsDashboard.DashboardResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var query utilsDashboard.DashboardQuery
		if err := c.QueryParser(&query); err != nil {
			return c.Status(400).JSON(utilsDashboard.DashboardResponse{
				Success: false,
				Message: "รูปแบบ query ไม่ถูกต้อง",
			})
		}

		handlerDashboard.SetDefaultDateIfNeeded(&query)

		if err := handlerDashboard.ValidateDateRange(query); err != nil {
			return c.Status(400).JSON(utilsDashboard.DashboardResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		data, err := serviceDashboard.GetAverageData(db, int(user.ID), user.Role, query.StartDate, query.EndDate, query.StartTime, query.EndTime)
		if err != nil {
			log.Printf("❌ GetDashboard error: %v", err)
			return c.Status(500).JSON(utilsDashboard.DashboardResponse{
				Success: false,
				Message: "เกิดข้อผิดพลาดในการดึงข้อมูล",
			})
		}

		return c.JSON(utilsDashboard.DashboardResponse{
			Success: true,
			Message: "ดึงข้อมูลสำเร็จ",
			Data:    data,
		})
	}
}

func GetSum(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsDashboard.SumResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var query utilsDashboard.DashboardQuery
		if err := c.QueryParser(&query); err != nil {
			return c.Status(400).JSON(utilsDashboard.SumResponse{
				Success: false,
				Message: "รูปแบบ query ไม่ถูกต้อง",
			})
		}

		handlerDashboard.SetDefaultYearIfNeeded(&query)

		if err := handlerDashboard.ValidateDateRange(query); err != nil {
			return c.Status(400).JSON(utilsDashboard.SumResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		data, err := serviceDashboard.GetSumData(db, int(user.ID), user.Role, query.StartDate, query.EndDate, query.StartTime, query.EndTime)
		if err != nil {
			log.Printf("❌ GetSum error: %v", err)
			return c.Status(500).JSON(utilsDashboard.SumResponse{
				Success: false,
				Message: "เกิดข้อผิดพลาดในการดึงข้อมูล",
			})
		}

		return c.JSON(utilsDashboard.SumResponse{
			Success: true,
			Message: "ดึงข้อมูลสำเร็จ",
			Data:    data,
		})
	}
}

func GetDaily(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsDashboard.DailyResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var query utilsDashboard.DashboardQuery
		if err := c.QueryParser(&query); err != nil {
			return c.Status(400).JSON(utilsDashboard.DailyResponse{
				Success: false,
				Message: "รูปแบบ query ไม่ถูกต้อง",
			})
		}

		if err := handlerDashboard.ValidateDateRange(query); err != nil {
			return c.Status(400).JSON(utilsDashboard.DailyResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		data, err := serviceDashboard.GetDailyData(db, int(user.ID), user.Role, query.StartDate, query.EndDate, query.StartTime, query.EndTime)
		if err != nil {
			log.Printf("❌ GetDaily error: %v", err)
			return c.Status(500).JSON(utilsDashboard.DailyResponse{
				Success: false,
				Message: "เกิดข้อผิดพลาดในการดึงข้อมูล",
			})
		}

		return c.JSON(utilsDashboard.DailyResponse{
			Success: true,
			Message: "ดึงข้อมูลสำเร็จ",
			Data:    data,
		})
	}
}

func GetStatus(db *bun.DB) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user_ecobase").(*middleware.UserEcobaseInfo)
		if user == nil {
			return c.Status(401).JSON(utilsDashboard.StatusResponse{
				Success: false,
				Message: "ไม่พบข้อมูลผู้ใช้",
			})
		}

		var query utilsDashboard.DashboardQuery
		if err := c.QueryParser(&query); err != nil {
			return c.Status(400).JSON(utilsDashboard.StatusResponse{
				Success: false,
				Message: "รูปแบบ query ไม่ถูกต้อง",
			})
		}

		handlerDashboard.SetDefaultDateIfNeeded(&query)

		if err := handlerDashboard.ValidateDateRange(query); err != nil {
			return c.Status(400).JSON(utilsDashboard.StatusResponse{
				Success: false,
				Message: err.Error(),
			})
		}

		data, err := serviceDashboard.GetStatusPercentage(db, int(user.ID), user.Role, query.StartDate, query.EndDate, query.StartTime, query.EndTime)
		if err != nil {
			log.Printf("❌ GetStatus error: %v", err)
			return c.Status(500).JSON(utilsDashboard.StatusResponse{
				Success: false,
				Message: "เกิดข้อผิดพลาดในการดึงข้อมูล",
			})
		}

		return c.JSON(utilsDashboard.StatusResponse{
			Success: true,
			Message: "ดึงข้อมูลสำเร็จ",
			Data:    data,
		})
	}
}
