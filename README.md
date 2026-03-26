# AI Investment Dashboard

> A Bloomberg-style AI-powered financial intelligence platform for portfolio management, market analysis, and investment recommendations.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## Overview

The AI Investment Dashboard is a comprehensive financial platform that combines:

- **Portfolio Management** - Track stocks, ETFs, mutual funds, crypto, and bonds
- **AI-Powered Analytics** - ML-driven insights and predictions
- **Market Intelligence** - Real-time market data and analysis
- **Automated Rebalancing** - Optimization-based portfolio rebalancing
- **Goal-Based Investing** - Track and plan for financial goals

### Key Features

#### 📊 Portfolio Tracking

- Multi-portfolio management
- Real-time portfolio valuation
- Transaction history
- Performance analytics (CAGR, Sharpe ratio, drawdown)
- Asset allocation visualization

#### 🤖 AI-Powered Insights

- Portfolio health scoring (0-100)
- Diversification analysis
- Risk profiling
- Personalized recommendations
- Market predictions with confidence scores

#### 📈 Market Analysis

- Real-time quotes
- Technical indicators (RSI, MACD, Bollinger Bands)
- Sector performance
- Top gainers/losers
- Volume leaders

#### 🎯 Stock Scoring

Multi-factor scoring system:

- 35% Fundamentals (P/E, ROE, debt ratios)
- 25% Growth metrics
- 20% Technical indicators
- 10% Momentum
- 10% Risk assessment

#### 🔄 Automated Rebalancing

- Detects portfolio imbalances
- Optimization-based suggestions
- Tax impact analysis
- One-click execution

#### 📱 Additional Features

- Watchlist management
- Price alerts
- Options analytics
- Goal-based investing
- News & sentiment analysis

---

## Architecture

```
┌─────────────────────────────────────────┐
│  Frontend (Next.js 16 + TypeScript)    │
├─────────────────────────────────────────┤
│  • Server-side rendering               │
│  • Real-time updates (WebSocket)       │
│  • Responsive design                   │
│  • Interactive charts (Recharts)       │
└──────────────────┬──────────────────────┘
                   │
         ┌─────────┴─────────┐
         │                   │
┌────────▼────────┐  ┌──────▼──────────┐
│  Backend API    │  │  ML Service     │
│  (Node.js)      │  │  (Python)       │
├─────────────────┤  ├─────────────────┤
│  • REST API     │  │  • FastAPI      │
│  • WebSocket    │  │  • ML Models    │
│  • Auth (JWT)   │  │  • Predictions  │
└────────┬────────┘  └──────┬──────────┘
         │                  │
         └─────────┬────────┘
                   │
      ┌────────────┴─────────────┐
      │                          │
┌─────▼──────┐          ┌───────▼──────┐
│ PostgreSQL │          │    Redis     │
│ TimescaleDB│          │   (Cache)    │
└────────────┘          └──────────────┘
```

---

## Technology Stack

### Frontend

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Library**: shadcn/ui
- **Charts**: Recharts
- **State Management**: Zustand
- **Data Fetching**: React Query

### Backend

- **Runtime**: Node.js
- **Framework**: Express
- **Language**: TypeScript
- **Authentication**: JWT
- **Validation**: Zod
- **WebSocket**: Socket.io

### ML Service

- **Framework**: FastAPI
- **Language**: Python 3.11+
- **ML Libraries**:
  - scikit-learn
  - TensorFlow/Keras
  - XGBoost
  - Prophet (Facebook)
  - pandas, numpy

### Database

- **Main DB**: PostgreSQL 15
- **Time-Series**: TimescaleDB
- **Cache**: Redis 7

### DevOps

- **Containerization**: Docker
- **Orchestration**: Kubernetes
- **IaC**: Terraform
- **CI/CD**: GitHub Actions
- **Monitoring**: Prometheus + Grafana

---

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.11+
- PostgreSQL 15+
- Redis 7+
- Docker & Docker Compose (recommended)

### Installation

#### Using Docker Compose (Recommended)

1. Clone the repository

```bash
git clone https://github.com/yourorg/finance-ai.git
cd finance-ai
```

2. Set up environment variables

```bash
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
cp ml-service/.env.example ml-service/.env
```

3. Start all services

```bash
docker-compose up -d
```

4. Initialize database

```bash
docker-compose exec backend npm run migrate
docker-compose exec backend npm run seed
```

5. Access the application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **ML Service**: http://localhost:8000
- **API Docs**: http://localhost:3001/api-docs

#### Manual Installation

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

**Backend**

```bash
cd backend
npm install
npm run migrate
npm run dev
```

**ML Service**

```bash
cd ml-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Database**

```bash
# Install PostgreSQL and TimescaleDB
psql -U postgres -f docs/DATABASE_SCHEMA.sql
```

---

## Project Structure

```
finance-ai/
├── frontend/                 # Next.js frontend
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── components/      # React components
│   │   ├── lib/             # Utilities
│   │   ├── hooks/           # Custom hooks
│   │   ├── store/           # Zustand stores
│   │   └── types/           # TypeScript types
│   └── package.json
│
├── backend/                  # Node.js backend
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── services/        # Business logic
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Express middleware
│   │   └── utils/           # Utilities
│   └── package.json
│
├── ml-service/               # Python ML service
│   ├── app/
│   │   ├── api/             # FastAPI routes
│   │   ├── models/          # ML models
│   │   ├── ml/              # Model training
│   │   ├── features/        # Feature engineering
│   │   └── schemas/         # Pydantic schemas
│   └── requirements.txt
│
├── data-pipeline/            # Data ingestion
│   ├── src/
│   │   ├── tasks/           # Celery tasks
│   │   ├── ingestion/       # Data fetchers
│   │   └── processors/      # Data processors
│   └── requirements.txt
│
├── infrastructure/           # DevOps
│   ├── docker/              # Dockerfiles
│   ├── kubernetes/          # K8s manifests
│   └── terraform/           # IaC
│
├── docs/                     # Documentation
│   ├── SYSTEM_ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.sql
│   ├── API_DESIGN.md
│   └── AI_ML_ARCHITECTURE.md
│
├── docker-compose.yml
├── IMPLEMENTATION_ROADMAP.md
└── README.md
```

---

## API Documentation

### Authentication

```http
POST /api/v1/auth/register
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
```

### Portfolio Management

```http
GET    /api/v1/portfolios
POST   /api/v1/portfolios
GET    /api/v1/portfolios/:id
PATCH  /api/v1/portfolios/:id
DELETE /api/v1/portfolios/:id
GET    /api/v1/portfolios/:id/holdings
POST   /api/v1/portfolios/:id/holdings
```

### Market Data

```http
GET /api/v1/market/quotes?symbols=AAPL,MSFT
GET /api/v1/market/search?q=apple
GET /api/v1/market/symbols/:symbol
GET /api/v1/market/symbols/:symbol/history
```

### AI Insights

```http
GET /api/v1/ai/portfolio/:portfolioId/analysis
GET /api/v1/ai/predictions/:symbol
GET /api/v1/ai/recommendations
GET /api/v1/ai/stock-scores
```

### Rebalancing

```http
GET  /api/v1/portfolios/:id/rebalance/suggestions
POST /api/v1/portfolios/:id/rebalance
```

Full API documentation: [API_DESIGN.md](docs/API_DESIGN.md)

---

## AI Models

### 1. Portfolio Analyzer

Analyzes portfolio health and generates insights.

**Metrics:**

- Health Score (0-100)
- Diversification Score (0-100)
- Risk Score (0-10)
- Expected Return
- Sharpe Ratio, Beta, Alpha

### 2. Price Predictor

Ensemble model for price predictions.

**Models:**

- LSTM (sequential patterns)
- Prophet (trend & seasonality)
- XGBoost (feature-based)

**Output:**

- Predicted price
- Confidence score
- Signal (buy/sell/neutral)
- Target price & stop loss

### 3. Stock Scorer

Multi-factor scoring system.

**Components:**

- Fundamental Score (35%)
- Growth Score (25%)
- Technical Score (20%)
- Momentum Score (10%)
- Risk Score (10%)

**Rating:** A+, A, A-, B+, B, B-, C+, C, D

### 4. Rebalancer

Optimization-based portfolio rebalancing.

**Features:**

- Constraint-based optimization
- Tax impact calculation
- Transaction cost minimization

---

## Configuration

### Environment Variables

**Frontend (.env.local)**

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3001
NEXT_PUBLIC_ENV=development
```

**Backend (.env)**

```env
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://user:pass@localhost:5432/investdb
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1h
REFRESH_TOKEN_EXPIRES_IN=7d
ML_SERVICE_URL=http://localhost:8000
ALPHA_VANTAGE_API_KEY=your-key
```

**ML Service (.env)**

```env
DATABASE_URL=postgresql://user:pass@localhost:5432/investdb
REDIS_URL=redis://localhost:6379
MODEL_PATH=./data/models
CACHE_DIR=./data/cache
LOG_LEVEL=INFO
```

---

## Testing

### Backend Tests

```bash
cd backend
npm test                    # Run all tests
npm run test:unit          # Unit tests
npm run test:integration   # Integration tests
npm run test:coverage      # Coverage report
```

### Frontend Tests

```bash
cd frontend
npm test                   # Run all tests
npm run test:watch        # Watch mode
npm run test:coverage     # Coverage report
```

### ML Service Tests

```bash
cd ml-service
pytest                     # Run all tests
pytest --cov              # With coverage
pytest -v                 # Verbose
```

### E2E Tests

```bash
cd frontend
npm run test:e2e          # Playwright E2E tests
```

---

## Deployment

### Using Docker

```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Using Kubernetes

```bash
kubectl apply -f infrastructure/kubernetes/
```

### Manual Deployment

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed instructions.

---

## Performance

### Benchmarks

- API Response Time: <200ms (p95)
- ML Prediction Time: <500ms
- WebSocket Latency: <50ms
- Database Queries: <100ms

### Scalability

- Supports 10,000+ concurrent users
- Handles 1M+ daily API requests
- Processes 100+ portfolios/second

---

## Security

- JWT-based authentication
- Password hashing (bcrypt)
- Rate limiting (Redis)
- Input validation (Zod)
- SQL injection prevention
- XSS protection
- HTTPS/TLS encryption
- API key encryption

---

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## Roadmap

See [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md) for the complete development plan.

### Phase 1: Foundation (Weeks 1-2) ✅

- Project setup
- Database schema
- Basic authentication

### Phase 2: Core APIs (Weeks 3-4) 🚧

- Portfolio management
- Market data integration
- Transaction handling

### Phase 3: Frontend (Weeks 5-7) 📅

- Dashboard UI
- Portfolio pages
- Real-time updates

### Phase 4: AI/ML (Weeks 8-10) 📅

- ML models
- AI insights
- Predictions

### Phase 5: Advanced Features (Weeks 11-13) 📅

- Goal-based investing
- Options analytics
- Notifications

### Phase 6: Launch (Weeks 14-16) 📅

- Testing
- Optimization
- Deployment

---

## License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

---

## Disclaimer

**This platform is for educational and informational purposes only. It is not financial advice. Always consult with a qualified financial advisor before making investment decisions. Past performance does not guarantee future results.**

---

## Support

- 📧 Email: support@investdash.com
- 💬 Discord: [Join our community](https://discord.gg/investdash)
- 📚 Docs: [Documentation](https://docs.investdash.com)
- 🐛 Issues: [GitHub Issues](https://github.com/yourorg/finance-ai/issues)

---

## Acknowledgments

- Market data provided by Alpha Vantage, Polygon.io
- ML models inspired by academic research
- UI design inspired by Bloomberg Terminal
- Community contributors

---

Built with ❤️ by the Investment Dashboard Team
