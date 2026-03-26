import db from "../config/db"

export class WatchlistService {
  async getWatchlists(userId: string) {
    const query = `SELECT * FROM watchlists WHERE user_id = $1 ORDER BY created_at DESC`
    const result = await db.query(query, [userId])
    return result.rows
  }

  async createWatchlist(
    userId: string,
    name: string,
    description: string = "",
  ) {
    const query = `
      INSERT INTO watchlists (user_id, watchlist_name, description)
      VALUES ($1, $2, $3)
      RETURNING *
    `
    const result = await db.query(query, [userId, name, description])
    return result.rows[0]
  }

  async getWatchlist(watchlistId: string) {
    const query = `SELECT * FROM watchlists WHERE watchlist_id = $1`
    const result = await db.query(query, [watchlistId])
    return result.rows[0]
  }

  async getWatchlistItems(watchlistId: string) {
    const query = `SELECT * FROM watchlist_items WHERE watchlist_id = $1`
    const result = await db.query(query, [watchlistId])
    return result.rows
  }

  async addWatchlistItem(watchlistId: string, symbol: string) {
    const query = `
      INSERT INTO watchlist_items (watchlist_id, symbol)
      VALUES ($1, $2)
      ON CONFLICT (watchlist_id, symbol) DO NOTHING
      RETURNING *
    `
    const result = await db.query(query, [watchlistId, symbol])
    return result.rows[0]
  }

  async removeWatchlistItem(watchlistId: string, symbol: string) {
    const query = `DELETE FROM watchlist_items WHERE watchlist_id = $1 AND symbol = $2 RETURNING item_id`
    const result = await db.query(query, [watchlistId, symbol])
    return (result.rowCount || 0) > 0
  }
}

export default new WatchlistService()
