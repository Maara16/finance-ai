import { Request, Response } from "express"
import marketService from "../services/market.service"

export class MarketDataController {
  async getQuote(req: Request, res: Response) {
    try {
      const symbol = req.params.symbol as string
      if (!symbol)
        return res.status(400).json({ message: "Symbol is required" })

      const quote = await marketService.getQuote(symbol.toUpperCase())
      res.status(200).json(quote)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error fetching market quote" })
    }
  }

  async searchSymbols(req: Request, res: Response) {
    try {
      const query = req.query.q as string
      if (!query)
        return res.status(400).json({ message: "Search query is required" })

      const results = await marketService.searchSymbols(query)
      res.status(200).json(results)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error searching symbols" })
    }
  }
}

export default new MarketDataController()
