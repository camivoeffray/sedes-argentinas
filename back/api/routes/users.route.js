import { validateLogin, validateRegister, validateUpdate, validateAdmin } from "../../middlewares/users.validate.js"
import { validateRol, validateToken } from "../../middlewares/auth.validate.js"
import * as userController from "../controllers/users.controller.js"
import { Router } from "express"

const router = Router()

router.get("/api/usuarios", [validateToken, validateRol(["admin"])], userController.getUsers)
router.get("/api/usuarios/:id", [validateToken, validateRol(["admin"])], userController.getUserById)
router.post("/api/usuarios", [validateRegister], userController.saveUsers)
router.post("/api/usuarios/admin", [validateToken, validateRol(["admin"]), validateAdmin], userController.saveAdminUser)
router.post("/api/usuarios/login", [validateLogin], userController.login)
router.patch("/api/usuarios/:id", [validateToken, validateRol(["admin"]), validateUpdate], userController.updateUser)
router.delete("/api/usuarios/:id", [validateToken, validateRol(["admin"])], userController.deleteUser)

export default router
