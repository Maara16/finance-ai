import { Router } from "express"
import alertController from "../controllers/alert.controller"
import { authenticateToken } from "../middleware/auth.middleware"

const router = Router()

router.use(authenticateToken)

router.get("/", alertController.getAlerts)
router.post("/", alertController.createAlert)
router.delete("/:id", alertController.deleteAlert)

export default router
