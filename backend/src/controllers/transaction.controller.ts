import { Response } from "express"
import { AuthRequest } from "../middleware/auth.middleware"
import transactionService from "../services/transaction.service"

export class TransactionController {
  async getTransactions(req: AuthRequest, res: Response) {
    try {
      const portfolioId = req.params.portfolioId as string
      const txs = await transactionService.getTransactions(portfolioId)
      res.status(200).json(txs)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error fetching transactions" })
    }
  }

  async createTransaction(req: AuthRequest, res: Response) {
    try {
      const portfolioId = req.params.portfolioId as string
      const { type, symbol, quantity, price, date } = req.body

      const totalAmount = quantity * price

      const tx = await transactionService.createTransaction(
        portfolioId,
        type,
        symbol,
        quantity,
        price,
        totalAmount,
        date,
      )
      res.status(201).json(tx)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error creating transaction" })
    }
  }

  async getTransaction(req: AuthRequest, res: Response) {
    try {
      const tx = await transactionService.getTransactionById(
        req.params.id as string,
      )
      if (!tx) return res.status(404).json({ message: "Transaction not found" })
      res.status(200).json(tx)
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error fetching transaction" })
    }
  }

  async deleteTransaction(req: AuthRequest, res: Response) {
    try {
      const deleted = await transactionService.deleteTransaction(
        req.params.id as string,
      )
      if (!deleted)
        return res.status(404).json({ message: "Transaction not found" })
      res.status(200).json({ message: "Transaction deleted" })
    } catch (error) {
      console.error(error)
      res.status(500).json({ message: "Error deleting transaction" })
    }
  }
}

export default new TransactionController()
