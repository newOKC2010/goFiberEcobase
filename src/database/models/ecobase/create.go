package modelEcobase

import (
	modelAuth "go-fiber-ecobase/src/database/models/auth"
	"time"

	"github.com/uptrace/bun"
)

// water models
type EcobaseStatus struct {
	bun.BaseModel `bun:"table:status_ecobase,alias:es"`

	StatusID   int    `bun:"status_id,pk,autoincrement"` // รหัสสถานะ (PK)
	StatusName string `bun:"status_name,notnull"`        // ชื่อสถานะ
}

type MainEcobase struct {
	bun.BaseModel `bun:"table:main_ecobase,alias:me"`

	ID                      int        `bun:"id,pk,autoincrement"`                           // รหัสข้อมูล (PK)
	CheckedBy               int        `bun:"checked_by,notnull"`                            // รหัสผู้บันทึกข้อมูล
	CheckedDate             time.Time  `bun:"checked_date,type:date,notnull"`                // วันที่ตรวจสอบ
	CheckedTime             time.Time  `bun:"checked_time,type:time,notnull"`                // เวลาที่ตรวจสอบ
	ElectricityUsage        *float64   `bun:"electricity_usage"`                             // การใช้ไฟฟ้า (หน่วย)
	WaterUsage              *float64   `bun:"water_usage"`                                   // การใช้น้ำ (ลูกบาศก์เมตร)
	WastewaterInflow        *float64   `bun:"wastewater_inflow"`                             // น้ำเสียที่ไหลเข้า (ลูกบาศก์เมตร)
	WastewaterOutflow       *float64   `bun:"wastewater_outflow"`                            // น้ำเสียที่ไหลออก (ลูกบาศก์เมตร)
	ChemicalUsage           *float64   `bun:"chemical_usage"`                                // การใช้สารเคมี (กิโลกรัม)
	TreatmentSystemStatusID *int       `bun:"treatment_system_status_id"`                    // สถานะระบบบำบัดน้ำเสีย
	WaterPumpStatusID       *int       `bun:"water_pump_status_id"`                          // สถานะปั๊มน้ำ
	AeratorStatusID         *int       `bun:"aerator_status_id"`                             // สถานะเครื่องเติมอากาศ
	WastewaterMixerStatusID *int       `bun:"wastewater_mixer_status_id"`                    // สถานะเครื่องกวนน้ำเสีย
	ChemicalMixerStatusID   *int       `bun:"chemical_mixer_status_id"`                      // สถานะเครื่องกวนสารเคมี
	SludgePumpStatusID      *int       `bun:"sludge_pump_status_id"`                         // สถานะปั๊มสูบตะกอน
	PhValue                 *float64   `bun:"ph_value"`                                      // ค่า pH
	SludgeRemoval           *float64   `bun:"sludge_removal"`                                // ปริมาณตะกอนที่กำจัด (ลูกบาศก์เมตร)
	ResidualChlorine        *float64   `bun:"residual_chlorine"`                             // คลอรีนคงเหลือ (มิลลิกรัม/ลิตร)
	CreatedAt               time.Time  `bun:"created_at,nullzero,default:current_timestamp"` // วันที่สร้างข้อมูล
	UpdatedAt               time.Time  `bun:"updated_at,nullzero,default:current_timestamp"` // วันที่แก้ไขล่าสุด
	DeletedAt               *time.Time `bun:"deleted_at"`                                    // วันที่ลบข้อมูล (soft delete)

	User                  *modelAuth.UserEcobase `bun:"rel:belongs-to,join:checked_by=id"`                        // ผู้บันทึกข้อมูล
	TreatmentSystemStatus *EcobaseStatus         `bun:"rel:belongs-to,join:treatment_system_status_id=status_id"` // สถานะระบบบำบัดน้ำเสีย
	WaterPumpStatus       *EcobaseStatus         `bun:"rel:belongs-to,join:water_pump_status_id=status_id"`       // สถานะปั๊มน้ำ
	AeratorStatus         *EcobaseStatus         `bun:"rel:belongs-to,join:aerator_status_id=status_id"`          // สถานะเครื่องเติมอากาศ
	WastewaterMixerStatus *EcobaseStatus         `bun:"rel:belongs-to,join:wastewater_mixer_status_id=status_id"` // สถานะเครื่องกวนน้ำเสีย
	ChemicalMixerStatus   *EcobaseStatus         `bun:"rel:belongs-to,join:chemical_mixer_status_id=status_id"`   // สถานะเครื่องกวนสารเคมี
	SludgePumpStatus      *EcobaseStatus         `bun:"rel:belongs-to,join:sludge_pump_status_id=status_id"`      // สถานะปั๊มสูบตะกอน
}

// Waste models
type WasteType struct {
	bun.BaseModel `bun:"table:waste_type_ecobase,alias:wt"`

	ID   int    `bun:"id,pk,autoincrement"`
	Name string `bun:"name,notnull"`
}

type WasteMain struct {
	bun.BaseModel `bun:"table:waste_main_ecobase,alias:wm"`

	ID          int        `bun:"id,pk,autoincrement"`
	CheckedBy   int        `bun:"checked_by,notnull"`
	WasteTypeID int        `bun:"waste_type_id,notnull"`
	Amount      float64    `bun:"amount,type:numeric(10,2),notnull"`
	RecordDate  time.Time  `bun:"record_date,type:date,notnull"`
	CreatedAt   time.Time  `bun:"created_at,nullzero,default:current_timestamp"`
	UpdatedAt   time.Time  `bun:"updated_at,nullzero,default:current_timestamp"`
	DeletedAt   *time.Time `bun:"deleted_at"`

	WasteType *WasteType             `bun:"rel:belongs-to,join:waste_type_id=id"`
	User      *modelAuth.UserEcobase `bun:"rel:belongs-to,join:checked_by=id"`
}

// Fire Extinguisher models
type FireExtinguisher struct {
	bun.BaseModel `bun:"table:fire_extinguishers,alias:fe"`

	ID         int        `bun:"id,pk,autoincrement"`
	Code       string     `bun:"code,unique,notnull"`   // รหัสถัง
	Location   *string    `bun:"location"`              // ตำแหน่งที่ติดตั้ง
	Type       *string    `bun:"type"`                  // ชนิดถัง
	MfgDate    *time.Time `bun:"mfg_date,type:date"`    // วันที่ผลิต
	ExpireDate *time.Time `bun:"expire_date,type:date"` // วันหมดอายุ
	CreatedAt  time.Time  `bun:"created_at,nullzero,default:current_timestamp"`
	DeletedAt  *time.Time `bun:"deleted_at"` // soft delete
}

type FireExtinguisherInspection struct {
	bun.BaseModel `bun:"table:fire_extinguisher_inspections,alias:fei"`

	ID             int        `bun:"id,pk,autoincrement"`
	ExtinguisherID int        `bun:"extinguisher_id,notnull"`        // FK → fire_extinguishers
	InspectedAt    time.Time  `bun:"inspected_at,type:date,notnull"` // วันที่ตรวจ
	HoseOk         *bool      `bun:"hose_ok"`                        // สายฉีด
	HandleOk       *bool      `bun:"handle_ok"`                      // คันบังคับ
	BodyOk         *bool      `bun:"body_ok"`                        // ตัวถัง
	GaugeOk        *bool      `bun:"gauge_ok"`                       // เกจความดัน/น้ำหนัก
	ObstructionOk  *bool      `bun:"obstruction_ok"`                 // สิ่งกีดขวาง
	InspectorID    *int64     `bun:"inspector_id"`                   // FK → user_ecobase
	CreatedAt      time.Time  `bun:"created_at,nullzero,default:current_timestamp"`
	DeletedAt      *time.Time `bun:"deleted_at"` // soft delete

	Extinguisher *FireExtinguisher `bun:"rel:belongs-to,join:extinguisher_id=id"`
}

func GetModelsEcobase() []interface{} {
	return []interface{}{
		(*EcobaseStatus)(nil),
		(*MainEcobase)(nil),
		(*WasteType)(nil),
		(*WasteMain)(nil),
		(*FireExtinguisher)(nil),
		(*FireExtinguisherInspection)(nil),
	}
}
