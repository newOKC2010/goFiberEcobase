package middleware

import (
	"context"
	"time"

	"github.com/uptrace/bun"

	modelAuth "go-fiber-ecobase/src/database/models/auth"
)

func VerifyToken(db *bun.DB, userID int64, token string) error {
	ctx := context.Background()
	tokenRecord := new(modelAuth.Tokens)

	err := db.NewSelect().
		Model(tokenRecord).
		Where("user_ecobase_id = ?", userID).
		Where("token = ?", token).
		Where("expires_at > ?", time.Now()).
		Scan(ctx)

	return err
}

func GetUserByID(db *bun.DB, userID int64) (*UserEcobaseInfo, error) {
	ctx := context.Background()
	user := new(modelAuth.UserEcobase)

	err := db.NewSelect().
		Model(user).
		Where("id = ?", userID).
		Scan(ctx)

	if err != nil {
		return nil, err
	}

	userInfo := &UserEcobaseInfo{
		ID:     user.ID,
		Email:  user.Email,
		Role:   string(user.Role),
		Status: user.Status,
	}

	return userInfo, nil
}
