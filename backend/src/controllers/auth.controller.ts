import { Request, Response } from "express"
import authService from "../services/auth.service"
import bcrypt from "bcrypt"
import { AuthRequest } from "../middleware/auth.middleware"

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      const { email, password, fullName } = req.body
      if (!email || !password) {
        return res
          .status(400)
          .json({ message: "Email and password are required" })
      }

      const existingUser = await authService.findUserByEmail(email)
      if (existingUser) {
        return res.status(409).json({ message: "User already exists" })
      }

      const saltRounds = 10
      const passwordHash = await bcrypt.hash(password, saltRounds)

      const user = await authService.registerUser(email, passwordHash, fullName)
      const token = authService.generateToken(user)

      res.status(201).json({ user, token })
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Server error during registration" })
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body
      const user = await authService.findUserByEmail(email)

      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" })
      }

      const isMatch = await bcrypt.compare(password, user.password_hash)
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" })
      }

      const token = authService.generateToken(user)

      // Remove password hash from response
      const { password_hash, ...userWithoutPassword } = user
      res.status(200).json({ user: userWithoutPassword, token })
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Server error during login" })
    }
  }

  async me(req: AuthRequest, res: Response) {
    res.status(200).json({ user: req.user })
  }
}

export default new AuthController()
