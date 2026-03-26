import api from "../lib/axios"

// Portfolios
export const getPortfolios = async () => (await api.get("/portfolios")).data
export const getPortfolioById = async (id: string) =>
  (await api.get(`/portfolios/${id}`)).data
export const createPortfolio = async (data: any) =>
  (await api.post("/portfolios", data)).data

// Transactions
export const getTransactions = async (portfolioId: string) =>
  (await api.get(`/portfolios/${portfolioId}/transactions`)).data
export const createTransaction = async (portfolioId: string, data: any) =>
  (await api.post(`/portfolios/${portfolioId}/transactions`, data)).data

// Market Data
export const getQuote = async (symbol: string) =>
  (await api.get(`/market/quotes/${symbol}`)).data
export const searchSymbols = async (query: string) =>
  (await api.get(`/market/search?q=${query}`)).data

// Watchlists
export const getWatchlists = async () => (await api.get("/watchlists")).data
export const createWatchlist = async (data: any) =>
  (await api.post("/watchlists", data)).data
export const getWatchlistItems = async (id: string) =>
  (await api.get(`/watchlists/${id}/items`)).data
export const addWatchlistItem = async (id: string, symbol: string) =>
  (await api.post(`/watchlists/${id}/items`, { symbol })).data
export const removeWatchlistItem = async (id: string, symbol: string) =>
  (await api.delete(`/watchlists/${id}/items/${symbol}`)).data

// Alerts
export const getAlerts = async () => (await api.get("/alerts")).data
export const createAlert = async (data: any) =>
  (await api.post("/alerts", data)).data
export const deleteAlert = async (id: string) =>
  (await api.delete(`/alerts/${id}`)).data

// Auth
export const login = async (data: any) =>
  (await api.post("/auth/login", data)).data
export const register = async (data: any) =>
  (await api.post("/auth/register", data)).data
export const getMe = async () => (await api.get("/auth/me")).data

// ML Services
export const analyzePortfolio = async (data: any) =>
  (await api.post("/ml/portfolio-analyze", data)).data
export const getStockScore = async (symbol: string) =>
  (await api.get(`/ml/score/${symbol}`)).data
export const getPricePrediction = async (symbol: string, days: number = 30) =>
  (await api.get(`/ml/predict/${symbol}?days=${days}`)).data
export const getSentiment = async (symbol: string) =>
  (await api.get(`/ml/sentiment/${symbol}`)).data
export const suggestRebalance = async (data: any) =>
  (await api.post("/ml/rebalance", data)).data
