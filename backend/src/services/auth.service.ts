import db from "../config/db"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET || "super_secret_jwt_key"

export class AuthService {
  async registerUser(email: string, passwordHash: string, fullName: string) {
    const result = await db.query(
      `INSERT INTO users (email, password_hash, full_name) 
       VALUES ($1, $2, $3) RETURNING user_id, email, full_name, role`,
      [email, passwordHash, fullName],
    )
    return result.rows[0]
  }

  async findUserByEmail(email: string) {
    const result = await db.query("SELECT * FROM users WHERE email = $1", [
      email,
    ])
    return result.rows[0]
  }

  generateToken(user: any) {
    return jwt.sign(
      { id: user.user_id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "24h" },
    )
  }
}

export default new AuthService()
