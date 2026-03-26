import { Router } from "express"
import transactionController from "../controllers/transaction.controller"
import { authenticateToken } from "../middleware/auth.middleware"

const router = Router({ mergeParams: true })

router.use(authenticateToken)

// Assuming these routes are mounted at /api/portfolios/:portfolioId/transactions
router.get("/", transactionController.getTransactions)
router.post("/", transactionController.createTransaction)
// Global transaction routes
router.get("/:id", transactionController.getTransaction)
router.delete("/:id", transactionController.deleteTransaction)

export default router
