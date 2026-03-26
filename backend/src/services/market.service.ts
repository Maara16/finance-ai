export class MarketDataService {
  async getQuote(symbol: string) {
    // Mocked realtime quote
    const basePrice = symbol === "AAPL" ? 150 : symbol === "MSFT" ? 300 : 100
    const volatility = basePrice * 0.02
    const currentPrice =
      basePrice + (Math.random() * volatility * 2 - volatility)

    return {
      symbol,
      price: parseFloat(currentPrice.toFixed(2)),
      change: parseFloat((currentPrice - basePrice).toFixed(2)),
      changePercent: parseFloat(
        (((currentPrice - basePrice) / basePrice) * 100).toFixed(2),
      ),
      timestamp: new Date().toISOString(),
    }
  }

  async searchSymbols(query: string) {
    // Mocked search results
    const db = [
      { symbol: "AAPL", name: "Apple Inc." },
      { symbol: "MSFT", name: "Microsoft Corporation" },
      { symbol: "GOOGL", name: "Alphabet Inc." },
      { symbol: "TSLA", name: "Tesla Inc." },
    ]
    return db.filter(
      (item) =>
        item.symbol.includes(query.toUpperCase()) ||
        item.name.toLowerCase().includes(query.toLowerCase()),
    )
  }
}

export default new MarketDataService()
