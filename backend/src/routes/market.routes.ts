import { Router } from "express"
import marketDataController from "../controllers/market.controller"
import { authenticateToken } from "../middleware/auth.middleware"

const router = Router()

router.use(authenticateToken)

router.get("/quotes/:symbol", marketDataController.getQuote)
router.get("/search", marketDataController.searchSymbols)

export default router
