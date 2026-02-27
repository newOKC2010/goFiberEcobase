package handlerDelete

import (
	"fmt"

	utilsDelete "go-fiber-ecobase/src/controller/ecobase/water/delete/utils"
)

func ValidateDeleteRequest(req utilsDelete.DeleteRequest) error {
	if req.ID <= 0 {
		return fmt.Errorf("id จำเป็นต้องระบุ")
	}
	return nil
}
