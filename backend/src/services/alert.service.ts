import db from "../config/db"

export class AlertService {
  async getAlerts(userId: string) {
    const query = `SELECT * FROM alerts WHERE user_id = $1 ORDER BY created_at DESC`
    const result = await db.query(query, [userId])
    return result.rows
  }

  async createAlert(
    userId: string,
    symbol: string,
    targetPrice: number,
    alertType: string,
  ) {
    const query = `
      INSERT INTO alerts (user_id, symbol, target_price, alert_type)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `
    const result = await db.query(query, [
      userId,
      symbol,
      targetPrice,
      alertType,
    ])
    return result.rows[0]
  }

  async deleteAlert(userId: string, alertId: string) {
    const query = `DELETE FROM alerts WHERE user_id = $1 AND alert_id = $2 RETURNING alert_id`
    const result = await db.query(query, [userId, alertId])
    return (result.rowCount || 0) > 0
  }
}

export default new AlertService()
