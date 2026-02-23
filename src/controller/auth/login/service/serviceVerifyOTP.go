package serviceLogin

import (
	"context"
	"time"

	"github.com/uptrace/bun"

	modelAuth "go-fiber-ecobase/src/database/models/auth"
)

func VerifyOTP(db *bun.DB, email, otp string) (*modelAuth.UserEcobase, bool) {
	ctx := context.Background()
	user := new(modelAuth.UserEcobase)

	err := db.NewSelect().
		Model(user).
		Where("LOWER(email) = LOWER(?)", email).
		Scan(ctx)

	if err != nil {
		return nil, false
	}

	// ตรวจสอบว่ามี OTP หรือไม่
	if user.OtpCode == nil || user.OtpExpiresAt == nil {
		return nil, false
	}

	// ตรวจสอบว่า OTP หมดอายุหรือไม่
	if time.Now().After(*user.OtpExpiresAt) {
		return nil, false
	}

	// ตรวจสอบว่า OTP ตรงกันหรือไม่
	if *user.OtpCode != otp {
		return nil, false
	}

	return user, true
}
