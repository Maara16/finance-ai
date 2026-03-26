import db from "../config/db"

export class PortfolioService {
  async getPortfolios(userId: string) {
    const query = `
      SELECT p.*, 
             COUNT(h.holding_id) as total_holdings
      FROM portfolios p
      LEFT JOIN holdings h ON p.portfolio_id = h.portfolio_id AND h.status = 'active'
      WHERE p.user_id = $1
      GROUP BY p.portfolio_id
      ORDER BY p.created_at DESC
    `
    const result = await db.query(query, [userId])
    return result.rows
  }

  async createPortfolio(
    userId: string,
    name: string,
    description: string = "",
  ) {
    const query = `
      INSERT INTO portfolios (user_id, portfolio_name, description)
      VALUES ($1, $2, $3)
      RETURNING *
    `
    const result = await db.query(query, [userId, name, description])
    return result.rows[0]
  }

  async getPortfolioById(userId: string, portfolioId: string) {
    const query = `
      SELECT * FROM portfolios WHERE user_id = $1 AND portfolio_id = $2
    `
    const result = await db.query(query, [userId, portfolioId])
    return result.rows[0]
  }

  async updatePortfolio(
    userId: string,
    portfolioId: string,
    name: string,
    description: string,
  ) {
    const query = `
      UPDATE portfolios
      SET portfolio_name = COALESCE($1, portfolio_name), 
          description = COALESCE($2, description),
          updated_at = CURRENT_TIMESTAMP
      WHERE user_id = $3 AND portfolio_id = $4
      RETURNING *
    `
    const result = await db.query(query, [
      name,
      description,
      userId,
      portfolioId,
    ])
    return result.rows[0]
  }

  async deletePortfolio(userId: string, portfolioId: string) {
    const query = `
      DELETE FROM portfolios WHERE user_id = $1 AND portfolio_id = $2 RETURNING portfolio_id
    `
    const result = await db.query(query, [userId, portfolioId])
    return (result.rowCount || 0) > 0
  }
}

export default new PortfolioService()
