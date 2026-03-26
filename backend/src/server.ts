import express from "express"
import cors from "cors"
import helmet from "helmet"
import rateLimit from "express-rate-limit"
import dotenv from "dotenv"
import pool from "./config/db"
import authRoutes from "./routes/auth.routes"
import portfolioRoutes from "./routes/portfolio.routes"
import transactionRoutes from "./routes/transaction.routes"
import marketRoutes from "./routes/market.routes"
import watchlistRoutes from "./routes/watchlist.routes"
import alertRoutes from "./routes/alert.routes"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(helmet())
app.use(cors())
app.use(express.json())

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
  message: "Too many requests from this IP, please try again after 15 minutes",
})

// Apply rate limiting to all requests
app.use(apiLimiter)

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/portfolios", portfolioRoutes)
app.use("/api/portfolios/:portfolioId/transactions", transactionRoutes)
app.use("/api/market", marketRoutes)
app.use("/api/watchlists", watchlistRoutes)
app.use("/api/alerts", alertRoutes)

// Health check
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", timestamp: new Date() })
})

async function start() {
  try {
    await pool.connect()
    console.log("🗄️  Database connected successfully")

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`)
    })
  } catch (err) {
    console.error("❌ Failed to connect to database:", err)
    process.exit(1)
  }
}

start()
