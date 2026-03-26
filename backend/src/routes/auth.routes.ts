import { Router } from "express"
import authController from "../controllers/auth.controller"
import { authenticateToken } from "../middleware/auth.middleware"

const router = Router()

router.post("/register", authController.register)
router.post("/login", authController.login)
router.get("/me", authenticateToken, authController.me)

router.post("/logout", (req, res) => {
  // In JWT, logout is usually handled client-side by deleting the token.
  // We just return a success message here.
  res.status(200).json({ message: "Logged out successfully" })
})

export default router
