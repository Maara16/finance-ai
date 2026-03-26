import { Router } from "express"
import watchlistController from "../controllers/watchlist.controller"
import { authenticateToken } from "../middleware/auth.middleware"

const router = Router()

router.use(authenticateToken)

router.get("/", watchlistController.getWatchlists)
router.post("/", watchlistController.createWatchlist)
router.get("/:id/items", watchlistController.getWatchlistItems)
router.post("/:id/items", watchlistController.addItem)
router.delete("/:id/items/:symbol", watchlistController.removeItem)

export default router
