import { Response } from "express"
import { AuthRequest } from "../middleware/auth.middleware"
import watchlistService from "../services/watchlist.service"

export class WatchlistController {
  async getWatchlists(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.id
      const watchlists = await watchlistService.getWatchlists(userId)
      res.status(200).json(watchlists)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error fetching watchlists" })
    }
  }

  async createWatchlist(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.id
      const { name, description } = req.body
      const wl = await watchlistService.createWatchlist(
        userId,
        name,
        description,
      )
      res.status(201).json(wl)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error creating watchlist" })
    }
  }

  async getWatchlistItems(req: AuthRequest, res: Response) {
    try {
      const items = await watchlistService.getWatchlistItems(
        req.params.id as string,
      )
      res.status(200).json(items)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error fetching watchlist items" })
    }
  }

  async addItem(req: AuthRequest, res: Response) {
    try {
      const { symbol } = req.body
      const item = await watchlistService.addWatchlistItem(
        req.params.id as string,
        symbol,
      )
      res.status(201).json({ message: "Added", item })
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error adding to watchlist" })
    }
  }

  async removeItem(req: AuthRequest, res: Response) {
    try {
      const symbol = req.params.symbol as string
      await watchlistService.removeWatchlistItem(
        req.params.id as string,
        symbol,
      )
      res.status(200).json({ message: "Removed" })
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error removing from watchlist" })
    }
  }
}

export default new WatchlistController()
