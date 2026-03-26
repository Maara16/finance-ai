import { Response } from "express"
import { AuthRequest } from "../middleware/auth.middleware"
import portfolioService from "../services/portfolio.service"

export class PortfolioController {
  async getPortfolios(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.id
      const portfolios = await portfolioService.getPortfolios(userId)
      res.status(200).json(portfolios)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error fetching portfolios" })
    }
  }

  async createPortfolio(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.id
      const { name, description } = req.body

      if (!name)
        return res.status(400).json({ message: "Portfolio name is required" })

      const portfolio = await portfolioService.createPortfolio(
        userId,
        name,
        description,
      )
      res.status(201).json(portfolio)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error creating portfolio" })
    }
  }

  async getPortfolioById(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.id
      const portfolioId = req.params.id as string
      const portfolio = await portfolioService.getPortfolioById(
        userId,
        portfolioId,
      )

      if (!portfolio)
        return res.status(404).json({ message: "Portfolio not found" })

      res.status(200).json(portfolio)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error fetching portfolio" })
    }
  }

  async updatePortfolio(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.id
      const portfolioId = req.params.id as string
      const { name, description } = req.body

      const updated = await portfolioService.updatePortfolio(
        userId,
        portfolioId,
        name,
        description,
      )
      if (!updated)
        return res.status(404).json({ message: "Portfolio not found" })

      res.status(200).json(updated)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error updating portfolio" })
    }
  }

  async deletePortfolio(req: AuthRequest, res: Response) {
    try {
      const userId = req.user.id
      const portfolioId = req.params.id as string

      const deleted = await portfolioService.deletePortfolio(
        userId,
        portfolioId,
      )
      if (!deleted)
        return res.status(404).json({ message: "Portfolio not found" })

      res.status(200).json({ message: "Portfolio deleted" })
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error deleting portfolio" })
    }
  }
}

export default new PortfolioController()
