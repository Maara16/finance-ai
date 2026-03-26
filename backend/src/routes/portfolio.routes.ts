import { Router } from "express"
import portfolioController from "../controllers/portfolio.controller"
import { authenticateToken } from "../middleware/auth.middleware"

const router = Router()

// Apply authentication middleware to all portfolio routes
router.use(authenticateToken)

router.get("/", portfolioController.getPortfolios)
router.post("/", portfolioController.createPortfolio)
router.get("/:id", portfolioController.getPortfolioById)
router.patch("/:id", portfolioController.updatePortfolio)
router.delete("/:id", portfolioController.deletePortfolio)

export default router
