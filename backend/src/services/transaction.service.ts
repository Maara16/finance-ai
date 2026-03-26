import db from "../config/db"

export class TransactionService {
  async getTransactions(portfolioId: string) {
    const query = `
      SELECT * FROM transactions 
      WHERE portfolio_id = $1 
      ORDER BY transaction_date DESC
    `
    const result = await db.query(query, [portfolioId])
    return result.rows
  }

  async createTransaction(
    portfolioId: string,
    type: string,
    symbol: string,
    quantity: number,
    price: number,
    totalAmount: number,
    date: string,
  ) {
    const query = `
      INSERT INTO transactions (portfolio_id, transaction_type, symbol, quantity, price, total_amount, transaction_date)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `
    const result = await db.query(query, [
      portfolioId,
      type,
      symbol,
      quantity,
      price,
      totalAmount,
      date,
    ])
    return result.rows[0]
  }

  async getTransactionById(transactionId: string) {
    const query = `SELECT * FROM transactions WHERE transaction_id = $1`
    const result = await db.query(query, [transactionId])
    return result.rows[0]
  }

  async deleteTransaction(transactionId: string) {
    const query = `DELETE FROM transactions WHERE transaction_id = $1 RETURNING transaction_id`
    const result = await db.query(query, [transactionId])
    return (result.rowCount || 0) > 0
  }
}

export default new TransactionService()
