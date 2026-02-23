package serviceLogin

import (
	"context"

	"github.com/uptrace/bun"

	modelAuth "go-fiber-ecobase/src/database/models/auth"
)

func GetUserByEmail(db *bun.DB, email string) (*modelAuth.UserEcobase, error) {
	ctx := context.Background()
	user := new(modelAuth.UserEcobase)

	err := db.NewSelect().
		Model(user).
		Where("LOWER(email) = LOWER(?)", email).
		Scan(ctx)

	if err != nil {
		return nil, err
	}

	return user, nil
}
