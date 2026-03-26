# AI Investment Dashboard - REST API Design

## API Versioning
Base URL: `https://api.investdash.com/v1`

## Authentication
All endpoints require authentication via JWT Bearer token except auth endpoints.

```
Authorization: Bearer <access_token>
```

---

## 1. Authentication & User Management

### POST /auth/register
Register a new user.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!",
  "fullName": "John Doe"
}
```

**Response (201):**
```json
{
  "userId": "uuid",
  "email": "user@example.com",
  "accessToken": "jwt_token",
  "refreshToken": "refresh_token",
  "expiresIn": 3600
}
```

### POST /auth/login
Authenticate user.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "SecurePass123!"
}
```

**Response (200):**
```json
{
  "userId": "uuid",
  "email": "user@example.com",
  "fullName": "John Doe",
  "role": "premium",
  "accessToken": "jwt_token",
  "refreshToken": "refresh_token",
  "expiresIn": 3600
}
```

### POST /auth/refresh
Refresh access token.

**Request:**
```json
{
  "refreshToken": "refresh_token"
}
```

### POST /auth/logout
Invalidate refresh token.

### GET /users/me
Get current user profile.

**Response (200):**
```json
{
  "userId": "uuid",
  "email": "user@example.com",
  "fullName": "John Doe",
  "role": "premium",
  "timezone": "America/New_York",
  "currency": "USD",
  "emailVerified": true,
  "twoFactorEnabled": false,
  "createdAt": "2024-01-15T10:00:00Z"
}
```

### PATCH /users/me
Update user profile.

---

## 2. Portfolio Management

### GET /portfolios
Get all portfolios for the authenticated user.

**Query Parameters:**
- `include` (optional): comma-separated list (holdings, performance, allocation)

**Response (200):**
```json
{
  "portfolios": [
    {
      "portfolioId": "uuid",
      "portfolioName": "My Main Portfolio",
      "portfolioType": "taxable",
      "riskTolerance": "balanced",
      "currentValue": 125450.75,
      "totalInvested": 100000.00,
      "totalProfitLoss": 25450.75,
      "totalProfitLossPct": 25.45,
      "dayChange": 1250.50,
      "dayChangePct": 1.01,
      "isDefault": true,
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-03-09T12:00:00Z"
    }
  ],
  "total": 1
}
```

### GET /portfolios/:portfolioId
Get specific portfolio details.

**Response (200):**
```json
{
  "portfolioId": "uuid",
  "portfolioName": "My Main Portfolio",
  "portfolioType": "taxable",
  "riskTolerance": "balanced",
  "description": "Long-term investment portfolio",
  "currentValue": 125450.75,
  "totalInvested": 100000.00,
  "totalProfitLoss": 25450.75,
  "totalProfitLossPct": 25.45,
  "dayChange": 1250.50,
  "dayChangePct": 1.01,
  "holdings": [
    {
      "holdingId": "uuid",
      "symbol": "AAPL",
      "assetClass": "stock",
      "quantity": 100,
      "averageBuyPrice": 150.00,
      "currentPrice": 175.50,
      "totalInvested": 15000.00,
      "currentValue": 17550.00,
      "profitLoss": 2550.00,
      "profitLossPct": 17.00,
      "dayChange": 150.00,
      "dayChangePct": 0.86,
      "weight": 13.98
    }
  ],
  "metrics": {
    "cagr": 18.5,
    "sharpeRatio": 1.45,
    "maxDrawdown": -12.3,
    "volatility": 15.2,
    "beta": 1.05,
    "alpha": 3.2
  }
}
```

### POST /portfolios
Create a new portfolio.

**Request:**
```json
{
  "portfolioName": "Retirement Portfolio",
  "portfolioType": "ira",
  "riskTolerance": "moderate",
  "description": "Tax-advantaged retirement account",
  "initialValue": 50000
}
```

### PATCH /portfolios/:portfolioId
Update portfolio details.

### DELETE /portfolios/:portfolioId
Delete portfolio (soft delete).

---

## 3. Holdings

### GET /portfolios/:portfolioId/holdings
Get all holdings for a portfolio.

**Query Parameters:**
- `status` (optional): active, sold, partial
- `assetClass` (optional): stock, etf, crypto, bond
- `sortBy` (optional): profitLoss, profitLossPct, currentValue
- `order` (optional): asc, desc

### GET /portfolios/:portfolioId/holdings/:holdingId
Get specific holding details.

### POST /portfolios/:portfolioId/holdings
Add a new holding.

**Request:**
```json
{
  "symbol": "AAPL",
  "assetClass": "stock",
  "quantity": 100,
  "averageBuyPrice": 150.00,
  "transactionDate": "2024-01-15"
}
```

### PATCH /portfolios/:portfolioId/holdings/:holdingId
Update holding.

### DELETE /portfolios/:portfolioId/holdings/:holdingId
Remove holding.

---

## 4. Transactions

### GET /portfolios/:portfolioId/transactions
Get transaction history.

**Query Parameters:**
- `type` (optional): buy, sell, dividend
- `startDate` (optional): YYYY-MM-DD
- `endDate` (optional): YYYY-MM-DD
- `page` (default: 1)
- `limit` (default: 50)

**Response (200):**
```json
{
  "transactions": [
    {
      "transactionId": "uuid",
      "transactionType": "buy",
      "symbol": "AAPL",
      "quantity": 100,
      "price": 150.00,
      "totalAmount": 15000.00,
      "fees": 9.99,
      "transactionDate": "2024-01-15",
      "broker": "Robinhood"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 125,
    "totalPages": 3
  }
}
```

### POST /portfolios/:portfolioId/transactions
Add transaction.

**Request:**
```json
{
  "transactionType": "buy",
  "symbol": "AAPL",
  "quantity": 100,
  "price": 150.00,
  "fees": 9.99,
  "transactionDate": "2024-01-15",
  "broker": "Robinhood",
  "notes": "Initial purchase"
}
```

---

## 5. Market Data

### GET /market/quotes
Get real-time quotes.

**Query Parameters:**
- `symbols` (required): comma-separated list (AAPL,MSFT,GOOGL)

**Response (200):**
```json
{
  "quotes": [
    {
      "symbol": "AAPL",
      "name": "Apple Inc.",
      "price": 175.50,
      "change": 2.50,
      "changePct": 1.44,
      "volume": 65432100,
      "marketCap": 2750000000000,
      "pe": 29.5,
      "high": 176.20,
      "low": 173.80,
      "open": 174.00,
      "previousClose": 173.00,
      "timestamp": "2024-03-09T16:00:00Z"
    }
  ]
}
```

### GET /market/search
Search for assets.

**Query Parameters:**
- `q` (required): search query
- `assetClass` (optional): stock, etf, crypto
- `limit` (default: 10)

**Response (200):**
```json
{
  "results": [
    {
      "symbol": "AAPL",
      "name": "Apple Inc.",
      "assetClass": "stock",
      "exchange": "NASDAQ",
      "sector": "Technology"
    }
  ]
}
```

### GET /market/symbols/:symbol
Get detailed asset information.

**Response (200):**
```json
{
  "symbol": "AAPL",
  "name": "Apple Inc.",
  "assetClass": "stock",
  "exchange": "NASDAQ",
  "sector": "Technology",
  "industry": "Consumer Electronics",
  "country": "USA",
  "marketCap": 2750000000000,
  "description": "Apple Inc. designs, manufactures...",
  "website": "https://www.apple.com",
  "ceo": "Tim Cook",
  "employees": 164000,
  "ipoDate": "1980-12-12"
}
```

### GET /market/symbols/:symbol/history
Get historical price data.

**Query Parameters:**
- `startDate` (required): YYYY-MM-DD
- `endDate` (optional): YYYY-MM-DD (default: today)
- `interval` (optional): 1d, 1w, 1m (default: 1d)

**Response (200):**
```json
{
  "symbol": "AAPL",
  "data": [
    {
      "date": "2024-03-09",
      "open": 174.00,
      "high": 176.20,
      "low": 173.80,
      "close": 175.50,
      "volume": 65432100
    }
  ]
}
```

### GET /market/sectors
Get sector performance.

**Response (200):**
```json
{
  "sectors": [
    {
      "sector": "Technology",
      "changePct": 1.25,
      "volume": 500000000,
      "topGainers": ["AAPL", "MSFT"],
      "topLosers": ["INTC"]
    }
  ]
}
```

### GET /market/indices
Get major indices.

**Response (200):**
```json
{
  "indices": [
    {
      "symbol": "^GSPC",
      "name": "S&P 500",
      "price": 5123.50,
      "change": 45.25,
      "changePct": 0.89
    }
  ]
}
```

---

## 6. AI Insights & Predictions

### GET /ai/portfolio/:portfolioId/analysis
Get AI portfolio analysis.

**Response (200):**
```json
{
  "portfolioId": "uuid",
  "analysisDate": "2024-03-09T12:00:00Z",
  "healthScore": 82,
  "diversificationScore": 75,
  "riskScore": 6.5,
  "expectedReturn": 12.5,
  "volatility": 15.2,
  "insights": [
    {
      "insightId": "uuid",
      "type": "concentration_risk",
      "title": "High Technology Sector Exposure",
      "description": "Your portfolio has 52% exposure to technology stocks. Consider diversifying into healthcare or energy ETFs.",
      "priority": 1,
      "actionable": true,
      "actionItems": [
        {
          "action": "reduce",
          "symbol": "AAPL",
          "amount": 5000
        }
      ],
      "impactScore": 8.5
    }
  ],
  "recommendations": [
    {
      "recommendationType": "buy",
      "symbol": "VHT",
      "name": "Vanguard Health Care ETF",
      "reason": "Diversification into healthcare sector",
      "suggestedAmount": 5000,
      "confidenceScore": 0.85
    }
  ]
}
```

### GET /ai/predictions/:symbol
Get AI prediction for a symbol.

**Query Parameters:**
- `timeframe` (optional): 1d, 1w, 1m, 3m (default: 1w)

**Response (200):**
```json
{
  "symbol": "AAPL",
  "currentPrice": 175.50,
  "predictionDate": "2024-03-09T12:00:00Z",
  "timeframe": "1w",
  "signal": "buy",
  "predictedPrice": 182.00,
  "confidenceScore": 0.78,
  "targetPrice": 185.00,
  "stopLoss": 170.00,
  "reasoning": "Strong technical indicators with positive momentum. RSI shows bullish divergence. Earnings expectations positive.",
  "factors": {
    "technical": {
      "score": 85,
      "rsi": 65,
      "macd": "bullish",
      "movingAverages": "above_all"
    },
    "fundamental": {
      "score": 82,
      "peRatio": 29.5,
      "growthRate": 15.2
    },
    "sentiment": {
      "score": 78,
      "newsScore": 0.65,
      "socialScore": 0.72
    }
  }
}
```

### GET /ai/recommendations
Get personalized investment recommendations.

**Query Parameters:**
- `riskTolerance` (optional): conservative, moderate, aggressive
- `amount` (optional): investment amount
- `assetClass` (optional): stock, etf, crypto

**Response (200):**
```json
{
  "recommendations": [
    {
      "symbol": "MSFT",
      "name": "Microsoft Corporation",
      "assetClass": "stock",
      "currentPrice": 415.50,
      "recommendationType": "strong_buy",
      "aiScore": 92,
      "fundamentalScore": 95,
      "technicalScore": 88,
      "growthScore": 90,
      "reasoning": "Strong fundamentals, positive technical momentum, AI growth potential",
      "suggestedAllocation": 5000,
      "targetPrice": 450.00,
      "stopLoss": 395.00,
      "expectedReturn": 8.3
    }
  ]
}
```

### GET /ai/stock-scores
Get top-rated stocks by AI scoring system.

**Query Parameters:**
- `minScore` (optional): minimum score (0-100)
- `sector` (optional): sector filter
- `limit` (default: 20)

**Response (200):**
```json
{
  "stocks": [
    {
      "symbol": "MSFT",
      "name": "Microsoft Corporation",
      "totalScore": 92,
      "fundamentalScore": 95,
      "growthScore": 90,
      "technicalScore": 88,
      "momentumScore": 85,
      "riskScore": 12,
      "valueScore": 78,
      "qualityScore": 96,
      "sentimentScore": 82,
      "rating": "A+",
      "currentPrice": 415.50,
      "sector": "Technology"
    }
  ]
}
```

---

## 7. Portfolio Rebalancing

### GET /portfolios/:portfolioId/rebalance/suggestions
Get rebalancing suggestions.

**Response (200):**
```json
{
  "portfolioId": "uuid",
  "currentAllocation": {
    "Technology": 52,
    "Healthcare": 15,
    "Financials": 20,
    "Consumer": 13
  },
  "targetAllocation": {
    "Technology": 35,
    "Healthcare": 25,
    "Financials": 20,
    "Consumer": 20
  },
  "suggestions": [
    {
      "suggestionId": "uuid",
      "reason": "High technology sector concentration",
      "expectedImprovement": 5.5,
      "actions": [
        {
          "action": "sell",
          "symbol": "AAPL",
          "currentValue": 17550,
          "suggestedValue": 12000,
          "difference": -5550
        },
        {
          "action": "buy",
          "symbol": "VHT",
          "currentValue": 0,
          "suggestedValue": 5550,
          "difference": 5550
        }
      ],
      "impactAnalysis": {
        "riskReduction": 2.3,
        "expectedReturnChange": -0.5,
        "diversificationImprovement": 8.5
      }
    }
  ]
}
```

### POST /portfolios/:portfolioId/rebalance
Execute rebalancing.

**Request:**
```json
{
  "suggestionId": "uuid",
  "autoExecute": false,
  "notes": "Quarterly rebalance"
}
```

---

## 8. Watchlist

### GET /watchlists
Get all watchlists.

**Response (200):**
```json
{
  "watchlists": [
    {
      "watchlistId": "uuid",
      "watchlistName": "Tech Stocks",
      "itemCount": 15,
      "isDefault": true,
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```

### GET /watchlists/:watchlistId
Get watchlist with items.

**Response (200):**
```json
{
  "watchlistId": "uuid",
  "watchlistName": "Tech Stocks",
  "description": "High-growth technology stocks",
  "items": [
    {
      "itemId": "uuid",
      "symbol": "AAPL",
      "name": "Apple Inc.",
      "currentPrice": 175.50,
      "change": 2.50,
      "changePct": 1.44,
      "targetPrice": 200.00,
      "aiSentiment": "bullish",
      "aiScore": 85,
      "addedAt": "2024-01-15T10:00:00Z"
    }
  ]
}
```

### POST /watchlists
Create watchlist.

### POST /watchlists/:watchlistId/items
Add item to watchlist.

**Request:**
```json
{
  "symbol": "AAPL",
  "targetPrice": 200.00,
  "notes": "Waiting for dip to buy"
}
```

### DELETE /watchlists/:watchlistId/items/:itemId
Remove item from watchlist.

---

## 9. Alerts

### GET /alerts
Get all alerts.

**Query Parameters:**
- `status` (optional): active, triggered, disabled

**Response (200):**
```json
{
  "alerts": [
    {
      "alertId": "uuid",
      "symbol": "AAPL",
      "condition": "price_above",
      "thresholdValue": 180.00,
      "currentValue": 175.50,
      "status": "active",
      "notifyEmail": true,
      "notifyPush": false,
      "createdAt": "2024-01-15T10:00:00Z"
    }
  ]
}
```

### POST /alerts
Create price alert.

**Request:**
```json
{
  "symbol": "AAPL",
  "condition": "price_above",
  "thresholdValue": 180.00,
  "notifyEmail": true,
  "notifyPush": true
}
```

### DELETE /alerts/:alertId
Delete alert.

---

## 10. Goals

### GET /goals
Get all investment goals.

**Response (200):**
```json
{
  "goals": [
    {
      "goalId": "uuid",
      "goalName": "Retirement Fund",
      "goalType": "retirement",
      "targetAmount": 1000000,
      "currentAmount": 125000,
      "progressPct": 12.5,
      "monthlyContribution": 2000,
      "targetDate": "2045-12-31",
      "expectedReturnRate": 0.08,
      "probabilityOfSuccess": 78.5,
      "recommendedMonthlyInvestment": 2500,
      "status": "active",
      "onTrack": false
    }
  ]
}
```

### GET /goals/:goalId
Get goal details with projections.

**Response (200):**
```json
{
  "goalId": "uuid",
  "goalName": "Retirement Fund",
  "goalType": "retirement",
  "targetAmount": 1000000,
  "currentAmount": 125000,
  "monthlyContribution": 2000,
  "targetDate": "2045-12-31",
  "expectedReturnRate": 0.08,
  "probabilityOfSuccess": 78.5,
  "recommendedMonthlyInvestment": 2500,
  "projections": {
    "conservative": 850000,
    "moderate": 1050000,
    "aggressive": 1300000
  },
  "milestones": [
    {
      "date": "2025-12-31",
      "targetAmount": 180000,
      "projectedAmount": 165000,
      "onTrack": false
    }
  ],
  "recommendations": [
    "Increase monthly contribution by $500 to improve success probability",
    "Consider higher growth allocation for better returns"
  ]
}
```

### POST /goals
Create investment goal.

**Request:**
```json
{
  "goalName": "House Down Payment",
  "goalType": "house",
  "targetAmount": 100000,
  "targetDate": "2027-12-31",
  "monthlyContribution": 1500,
  "riskTolerance": "moderate"
}
```

---

## 11. Options Trading

### GET /options/:symbol/chain
Get options chain.

**Query Parameters:**
- `expirationDate` (optional): YYYY-MM-DD
- `minDays` (optional): minimum days to expiration
- `maxDays` (optional): maximum days to expiration

**Response (200):**
```json
{
  "symbol": "AAPL",
  "underlyingPrice": 175.50,
  "expirations": [
    {
      "expirationDate": "2024-04-19",
      "daysToExpiration": 41,
      "calls": [
        {
          "strike": 180.00,
          "lastPrice": 3.50,
          "bid": 3.45,
          "ask": 3.55,
          "volume": 1250,
          "openInterest": 5400,
          "impliedVolatility": 0.32,
          "delta": 0.45,
          "gamma": 0.05,
          "theta": -0.15,
          "vega": 0.25
        }
      ],
      "puts": [
        {
          "strike": 170.00,
          "lastPrice": 2.80,
          "bid": 2.75,
          "ask": 2.85,
          "volume": 980,
          "openInterest": 4200,
          "impliedVolatility": 0.30,
          "delta": -0.38,
          "gamma": 0.05,
          "theta": -0.12,
          "vega": 0.22
        }
      ]
    }
  ]
}
```

### GET /options/unusual-activity
Get unusual options activity.

**Query Parameters:**
- `minPremium` (optional): minimum premium value
- `minVolumeOIRatio` (optional): minimum volume/OI ratio
- `limit` (default: 50)

**Response (200):**
```json
{
  "activities": [
    {
      "activityId": "uuid",
      "symbol": "AAPL",
      "optionType": "call",
      "strike": 180.00,
      "expirationDate": "2024-04-19",
      "volume": 15000,
      "openInterest": 5400,
      "volumeOIRatio": 2.78,
      "premium": 52500,
      "sentiment": "bullish",
      "detectedAt": "2024-03-09T14:30:00Z"
    }
  ]
}
```

### GET /options/strategies
Get suggested options strategies.

**Query Parameters:**
- `symbol` (required)
- `outlook` (optional): bullish, bearish, neutral
- `riskTolerance` (optional): conservative, moderate, aggressive

**Response (200):**
```json
{
  "strategies": [
    {
      "strategyName": "Covered Call",
      "outlook": "neutral",
      "riskLevel": "low",
      "maxProfit": 550,
      "maxLoss": -17000,
      "breakeven": 175.50,
      "description": "Sell call against existing stock position",
      "legs": [
        {
          "action": "own",
          "type": "stock",
          "quantity": 100,
          "price": 175.50
        },
        {
          "action": "sell",
          "type": "call",
          "strike": 180.00,
          "expiration": "2024-04-19",
          "quantity": 1,
          "premium": 3.50
        }
      ],
      "probabilityOfProfit": 65
    }
  ]
}
```

---

## 12. Analytics

### GET /portfolios/:portfolioId/performance
Get detailed performance analytics.

**Query Parameters:**
- `startDate` (optional): YYYY-MM-DD
- `endDate` (optional): YYYY-MM-DD
- `benchmark` (optional): ^GSPC, ^DJI (default: ^GSPC)

**Response (200):**
```json
{
  "portfolioId": "uuid",
  "period": {
    "startDate": "2024-01-01",
    "endDate": "2024-03-09"
  },
  "returns": {
    "total": 25.45,
    "annualized": 18.5,
    "1d": 1.01,
    "1w": 2.3,
    "1m": 5.2,
    "3m": 12.5,
    "6m": 18.2,
    "1y": 25.45,
    "ytd": 8.5
  },
  "riskMetrics": {
    "volatility": 15.2,
    "sharpeRatio": 1.45,
    "sortinoRatio": 1.82,
    "maxDrawdown": -12.3,
    "beta": 1.05,
    "alpha": 3.2,
    "treynorRatio": 0.16
  },
  "benchmarkComparison": {
    "benchmark": "S&P 500",
    "portfolioReturn": 25.45,
    "benchmarkReturn": 20.5,
    "outperformance": 4.95,
    "correlation": 0.85
  },
  "rollingReturns": [
    {
      "date": "2024-01-31",
      "return": 5.2
    }
  ]
}
```

### GET /portfolios/:portfolioId/attribution
Get return attribution analysis.

**Response (200):**
```json
{
  "portfolioId": "uuid",
  "totalReturn": 25.45,
  "attribution": {
    "assetAllocation": 12.5,
    "securitySelection": 8.2,
    "interaction": 2.5,
    "timing": 2.25
  },
  "sectorContribution": [
    {
      "sector": "Technology",
      "weight": 52,
      "return": 30.5,
      "contribution": 15.86
    }
  ],
  "topContributors": [
    {
      "symbol": "AAPL",
      "return": 17.0,
      "contribution": 2.38
    }
  ],
  "topDetractors": []
}
```

---

## 13. Market News & Sentiment

### GET /news
Get market news.

**Query Parameters:**
- `symbols` (optional): comma-separated symbols
- `category` (optional): markets, technology, crypto
- `sentiment` (optional): positive, negative, neutral
- `page` (default: 1)
- `limit` (default: 20)

**Response (200):**
```json
{
  "articles": [
    {
      "articleId": "uuid",
      "title": "Apple Announces New Product Line",
      "description": "Apple Inc. unveiled new products...",
      "url": "https://...",
      "source": "Bloomberg",
      "author": "John Smith",
      "publishedAt": "2024-03-09T10:00:00Z",
      "symbols": ["AAPL"],
      "sentiment": "positive",
      "sentimentScore": 0.75,
      "impactScore": 8.5
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 500
  }
}
```

---

## 14. WebSocket Events

Connect to: `wss://api.investdash.com/v1/ws`

### Authentication
```json
{
  "type": "auth",
  "token": "jwt_token"
}
```

### Subscribe to market data
```json
{
  "type": "subscribe",
  "channel": "market",
  "symbols": ["AAPL", "MSFT", "GOOGL"]
}
```

### Market update event
```json
{
  "type": "market:update",
  "symbol": "AAPL",
  "price": 175.50,
  "change": 2.50,
  "changePct": 1.44,
  "volume": 65432100,
  "timestamp": "2024-03-09T16:00:00Z"
}
```

### Portfolio update event
```json
{
  "type": "portfolio:change",
  "portfolioId": "uuid",
  "currentValue": 125450.75,
  "dayChange": 1250.50,
  "dayChangePct": 1.01
}
```

### Alert trigger event
```json
{
  "type": "alert:trigger",
  "alertId": "uuid",
  "symbol": "AAPL",
  "condition": "price_above",
  "thresholdValue": 180.00,
  "currentValue": 180.50,
  "triggeredAt": "2024-03-09T14:30:00Z"
}
```

### AI insight event
```json
{
  "type": "ai:insight",
  "portfolioId": "uuid",
  "insightId": "uuid",
  "title": "New Rebalancing Opportunity",
  "description": "Your technology allocation is now 55%...",
  "priority": 1
}
```

---

## Error Responses

All error responses follow this format:

```json
{
  "error": {
    "code": "INVALID_REQUEST",
    "message": "Detailed error message",
    "details": {
      "field": "email",
      "reason": "Invalid email format"
    },
    "timestamp": "2024-03-09T12:00:00Z",
    "requestId": "uuid"
  }
}
```

### Common Error Codes
- `UNAUTHORIZED` (401) - Invalid or missing authentication
- `FORBIDDEN` (403) - Insufficient permissions
- `NOT_FOUND` (404) - Resource not found
- `INVALID_REQUEST` (400) - Validation error
- `RATE_LIMIT_EXCEEDED` (429) - Too many requests
- `INTERNAL_ERROR` (500) - Server error
- `SERVICE_UNAVAILABLE` (503) - Service temporarily unavailable

---

## Rate Limiting

- Free tier: 100 requests/hour
- Premium tier: 1000 requests/hour
- Enterprise: Unlimited

Headers:
```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 995
X-RateLimit-Reset: 1710000000
```

---

## Pagination

All list endpoints support pagination:

**Query Parameters:**
- `page` (default: 1)
- `limit` (default: 20, max: 100)

**Response includes:**
```json
{
  "data": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 500,
    "totalPages": 25,
    "hasNext": true,
    "hasPrev": false
  }
}
```
