# Finance AI Investment Dashboard - Project Structure

## Complete Folder Structure

```
finance-ai/
├── docs/
│   ├── SYSTEM_ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.sql
│   ├── API_DESIGN.md
│   ├── DEPLOYMENT.md
│   └── USER_GUIDE.md
│
├── frontend/                          # Next.js 16 Frontend
│   ├── src/
│   │   ├── app/                      # Next.js App Router
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── register/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── layout.tsx
│   │   │   ├── (dashboard)/
│   │   │   │   ├── dashboard/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── portfolio/
│   │   │   │   │   ├── page.tsx
│   │   │   │   │   └── [portfolioId]/
│   │   │   │   │       └── page.tsx
│   │   │   │   ├── market/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── watchlist/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── ai-insights/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── predictions/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── rebalance/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── goals/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── options/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── analytics/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── layout.tsx
│   │   │   ├── api/                  # API Routes (if needed)
│   │   │   │   └── health/
│   │   │   │       └── route.ts
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── ui/                   # shadcn/ui components
│   │   │   │   ├── button.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── dialog.tsx
│   │   │   │   ├── dropdown-menu.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── select.tsx
│   │   │   │   ├── table.tsx
│   │   │   │   ├── tabs.tsx
│   │   │   │   ├── badge.tsx
│   │   │   │   └── ...
│   │   │   ├── dashboard/
│   │   │   │   ├── PortfolioOverview.tsx
│   │   │   │   ├── MarketOverview.tsx
│   │   │   │   ├── PerformanceChart.tsx
│   │   │   │   ├── AllocationChart.tsx
│   │   │   │   ├── AssetCard.tsx
│   │   │   │   └── MetricsGrid.tsx
│   │   │   ├── portfolio/
│   │   │   │   ├── HoldingsTable.tsx
│   │   │   │   ├── TransactionHistory.tsx
│   │   │   │   ├── PortfolioMetrics.tsx
│   │   │   │   ├── AddHoldingDialog.tsx
│   │   │   │   └── PortfolioSelector.tsx
│   │   │   ├── market/
│   │   │   │   ├── MarketIndices.tsx
│   │   │   │   ├── SectorPerformance.tsx
│   │   │   │   ├── TopMovers.tsx
│   │   │   │   ├── StockSearch.tsx
│   │   │   │   └── StockDetail.tsx
│   │   │   ├── ai/
│   │   │   │   ├── AIInsightCard.tsx
│   │   │   │   ├── PredictionCard.tsx
│   │   │   │   ├── RecommendationList.tsx
│   │   │   │   ├── StockScoreCard.tsx
│   │   │   │   └── PortfolioHealthScore.tsx
│   │   │   ├── charts/
│   │   │   │   ├── LineChart.tsx
│   │   │   │   ├── PieChart.tsx
│   │   │   │   ├── BarChart.tsx
│   │   │   │   ├── AreaChart.tsx
│   │   │   │   ├── CandlestickChart.tsx
│   │   │   │   └── HeatMap.tsx
│   │   │   ├── watchlist/
│   │   │   │   ├── WatchlistTable.tsx
│   │   │   │   ├── AddToWatchlist.tsx
│   │   │   │   └── PriceAlertDialog.tsx
│   │   │   ├── goals/
│   │   │   │   ├── GoalCard.tsx
│   │   │   │   ├── GoalProgressBar.tsx
│   │   │   │   ├── CreateGoalDialog.tsx
│   │   │   │   └── GoalProjection.tsx
│   │   │   ├── options/
│   │   │   │   ├── OptionsChain.tsx
│   │   │   │   ├── UnusualActivity.tsx
│   │   │   │   ├── StrategyCard.tsx
│   │   │   │   └── GreeksDisplay.tsx
│   │   │   ├── rebalance/
│   │   │   │   ├── RebalanceCard.tsx
│   │   │   │   ├── AllocationComparison.tsx
│   │   │   │   └── ActionsList.tsx
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── Sidebar.tsx
│   │   │   │   ├── Footer.tsx
│   │   │   │   └── MobileNav.tsx
│   │   │   └── shared/
│   │   │       ├── Loading.tsx
│   │   │       ├── ErrorBoundary.tsx
│   │   │       ├── ThemeToggle.tsx
│   │   │       └── NotificationBell.tsx
│   │   │
│   │   ├── lib/
│   │   │   ├── api.ts                # API client
│   │   │   ├── websocket.ts          # WebSocket client
│   │   │   ├── utils.ts              # Utility functions
│   │   │   ├── formatters.ts         # Data formatters
│   │   │   ├── validators.ts         # Input validation
│   │   │   └── constants.ts          # App constants
│   │   │
│   │   ├── hooks/
│   │   │   ├── usePortfolio.ts
│   │   │   ├── useMarketData.ts
│   │   │   ├── useWebSocket.ts
│   │   │   ├── useAuth.ts
│   │   │   ├── useAIInsights.ts
│   │   │   └── useLocalStorage.ts
│   │   │
│   │   ├── store/                    # Zustand state management
│   │   │   ├── authStore.ts
│   │   │   ├── portfolioStore.ts
│   │   │   ├── marketStore.ts
│   │   │   └── uiStore.ts
│   │   │
│   │   ├── types/
│   │   │   ├── portfolio.ts
│   │   │   ├── market.ts
│   │   │   ├── ai.ts
│   │   │   ├── user.ts
│   │   │   └── api.ts
│   │   │
│   │   └── styles/
│   │       └── globals.css
│   │
│   ├── public/
│   │   ├── images/
│   │   └── icons/
│   │
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── next.config.js
│   ├── .env.local
│   └── .env.example
│
├── backend/                           # Node.js + Express Backend
│   ├── src/
│   │   ├── config/
│   │   │   ├── database.ts
│   │   │   ├── redis.ts
│   │   │   ├── auth.ts
│   │   │   └── environment.ts
│   │   │
│   │   ├── controllers/
│   │   │   ├── authController.ts
│   │   │   ├── portfolioController.ts
│   │   │   ├── marketController.ts
│   │   │   ├── transactionController.ts
│   │   │   ├── watchlistController.ts
│   │   │   ├── goalController.ts
│   │   │   ├── optionsController.ts
│   │   │   └── analyticsController.ts
│   │   │
│   │   ├── services/
│   │   │   ├── authService.ts
│   │   │   ├── portfolioService.ts
│   │   │   ├── marketDataService.ts
│   │   │   ├── transactionService.ts
│   │   │   ├── watchlistService.ts
│   │   │   ├── goalService.ts
│   │   │   ├── optionsService.ts
│   │   │   ├── aiService.ts          # Communicates with ML service
│   │   │   └── notificationService.ts
│   │   │
│   │   ├── models/
│   │   │   ├── User.ts
│   │   │   ├── Portfolio.ts
│   │   │   ├── Holding.ts
│   │   │   ├── Transaction.ts
│   │   │   ├── Watchlist.ts
│   │   │   └── Goal.ts
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.ts
│   │   │   ├── errorHandler.ts
│   │   │   ├── rateLimiter.ts
│   │   │   ├── validator.ts
│   │   │   └── logger.ts
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.ts
│   │   │   ├── portfolio.ts
│   │   │   ├── market.ts
│   │   │   ├── transactions.ts
│   │   │   ├── watchlist.ts
│   │   │   ├── goals.ts
│   │   │   ├── options.ts
│   │   │   ├── ai.ts
│   │   │   └── index.ts
│   │   │
│   │   ├── utils/
│   │   │   ├── logger.ts
│   │   │   ├── encryption.ts
│   │   │   ├── jwt.ts
│   │   │   └── calculations.ts
│   │   │
│   │   ├── websocket/
│   │   │   ├── server.ts
│   │   │   ├── handlers.ts
│   │   │   └── events.ts
│   │   │
│   │   ├── types/
│   │   │   ├── express.d.ts
│   │   │   └── custom.d.ts
│   │   │
│   │   └── index.ts                  # Entry point
│   │
│   ├── tests/
│   │   ├── unit/
│   │   │   ├── services/
│   │   │   └── utils/
│   │   ├── integration/
│   │   │   └── api/
│   │   └── e2e/
│   │
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env
│   └── .env.example
│
├── ml-service/                        # Python ML Service
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                   # FastAPI entry point
│   │   │
│   │   ├── api/
│   │   │   ├── __init__.py
│   │   │   ├── v1/
│   │   │   │   ├── __init__.py
│   │   │   │   ├── portfolio.py
│   │   │   │   ├── predictions.py
│   │   │   │   ├── scoring.py
│   │   │   │   └── rebalancing.py
│   │   │   └── dependencies.py
│   │   │
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── config.py
│   │   │   ├── security.py
│   │   │   └── database.py
│   │   │
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── portfolio_analyzer.py
│   │   │   ├── price_predictor.py
│   │   │   ├── stock_scorer.py
│   │   │   ├── sentiment_analyzer.py
│   │   │   └── rebalancer.py
│   │   │
│   │   ├── ml/
│   │   │   ├── __init__.py
│   │   │   ├── models/
│   │   │   │   ├── lstm_model.py
│   │   │   │   ├── random_forest.py
│   │   │   │   ├── xgboost_model.py
│   │   │   │   └── prophet_model.py
│   │   │   ├── training/
│   │   │   │   ├── train_predictor.py
│   │   │   │   ├── train_scorer.py
│   │   │   │   └── hyperparameter_tuning.py
│   │   │   └── inference/
│   │   │       ├── predictor.py
│   │   │       └── scorer.py
│   │   │
│   │   ├── features/
│   │   │   ├── __init__.py
│   │   │   ├── technical_indicators.py
│   │   │   ├── fundamental_metrics.py
│   │   │   ├── sentiment_features.py
│   │   │   └── feature_engineering.py
│   │   │
│   │   ├── utils/
│   │   │   ├── __init__.py
│   │   │   ├── calculations.py
│   │   │   ├── data_preprocessing.py
│   │   │   └── validators.py
│   │   │
│   │   └── schemas/
│   │       ├── __init__.py
│   │       ├── portfolio.py
│   │       ├── prediction.py
│   │       └── scoring.py
│   │
│   ├── data/
│   │   ├── models/                   # Trained models
│   │   ├── cache/                    # Cached data
│   │   └── features/                 # Feature sets
│   │
│   ├── notebooks/                    # Jupyter notebooks
│   │   ├── exploratory/
│   │   ├── training/
│   │   └── evaluation/
│   │
│   ├── tests/
│   │   ├── test_api.py
│   │   ├── test_models.py
│   │   └── test_features.py
│   │
│   ├── requirements.txt
│   ├── requirements-dev.txt
│   ├── Dockerfile
│   └── .env.example
│
├── data-pipeline/                     # Data ingestion & processing
│   ├── src/
│   │   ├── __init__.py
│   │   ├── celery_app.py
│   │   │
│   │   ├── tasks/
│   │   │   ├── __init__.py
│   │   │   ├── market_data.py
│   │   │   ├── news_scraping.py
│   │   │   ├── sentiment_analysis.py
│   │   │   ├── portfolio_calculation.py
│   │   │   └── model_training.py
│   │   │
│   │   ├── ingestion/
│   │   │   ├── __init__.py
│   │   │   ├── alpha_vantage.py
│   │   │   ├── polygon_io.py
│   │   │   ├── coingecko.py
│   │   │   └── news_api.py
│   │   │
│   │   ├── processors/
│   │   │   ├── __init__.py
│   │   │   ├── price_processor.py
│   │   │   ├── indicator_calculator.py
│   │   │   └── news_processor.py
│   │   │
│   │   └── utils/
│   │       ├── __init__.py
│   │       └── database.py
│   │
│   ├── config/
│   │   └── celery_config.py
│   │
│   ├── requirements.txt
│   └── .env.example
│
├── infrastructure/                    # DevOps & Infrastructure
│   ├── docker/
│   │   ├── frontend.Dockerfile
│   │   ├── backend.Dockerfile
│   │   ├── ml-service.Dockerfile
│   │   └── data-pipeline.Dockerfile
│   │
│   ├── kubernetes/
│   │   ├── namespaces/
│   │   ├── deployments/
│   │   │   ├── frontend.yaml
│   │   │   ├── backend.yaml
│   │   │   ├── ml-service.yaml
│   │   │   └── data-pipeline.yaml
│   │   ├── services/
│   │   ├── configmaps/
│   │   ├── secrets/
│   │   └── ingress/
│   │
│   ├── terraform/
│   │   ├── main.tf
│   │   ├── variables.tf
│   │   ├── outputs.tf
│   │   ├── modules/
│   │   │   ├── vpc/
│   │   │   ├── eks/
│   │   │   ├── rds/
│   │   │   └── elasticache/
│   │   └── environments/
│   │       ├── dev/
│   │       ├── staging/
│   │       └── production/
│   │
│   ├── monitoring/
│   │   ├── prometheus/
│   │   │   └── prometheus.yml
│   │   ├── grafana/
│   │   │   └── dashboards/
│   │   └── alerts/
│   │
│   └── scripts/
│       ├── deploy.sh
│       ├── backup.sh
│       └── migrate.sh
│
├── scripts/
│   ├── seed-database.ts
│   ├── generate-mock-data.py
│   ├── backfill-historical-data.py
│   └── migrate-data.ts
│
├── docker-compose.yml
├── docker-compose.dev.yml
├── .github/
│   └── workflows/
│       ├── ci.yml
│       ├── cd.yml
│       └── tests.yml
│
├── .gitignore
├── README.md
└── LICENSE
```

## Key Directories Explained

### Frontend (`/frontend`)

- Next.js 16 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- shadcn/ui for UI components
- Zustand for state management
- React Query for data fetching

### Backend (`/backend`)

- Node.js + Express + TypeScript
- RESTful API
- WebSocket support
- JWT authentication
- PostgreSQL integration
- Redis caching

### ML Service (`/ml-service`)

- Python FastAPI
- Machine learning models (LSTM, Random Forest, XGBoost)
- Technical indicator calculations
- Sentiment analysis
- Portfolio optimization

### Data Pipeline (`/data-pipeline`)

- Celery task queue
- Market data ingestion
- News scraping
- Scheduled jobs
- Background processing

### Infrastructure (`/infrastructure`)

- Docker containers
- Kubernetes orchestration
- Terraform for IaC
- Monitoring setup
- CI/CD pipelines

## File Naming Conventions

- Components: PascalCase (e.g., `PortfolioOverview.tsx`)
- Utilities: camelCase (e.g., `formatCurrency.ts`)
- Hooks: camelCase with `use` prefix (e.g., `usePortfolio.ts`)
- Python files: snake_case (e.g., `market_data.py`)
- Constants: UPPER_SNAKE_CASE

## Environment Variables

Each service has its own `.env` file:

### Frontend `.env.local`

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3001
NEXT_PUBLIC_ENV=development
```

### Backend `.env`

```env
NODE_ENV=development
PORT=3001
DATABASE_URL=postgresql://user:pass@localhost:5432/investdb
REDIS_URL=redis://localhost:6379
JWT_SECRET=your-secret-key
ML_SERVICE_URL=http://localhost:8000
```

### ML Service `.env`

```env
DATABASE_URL=postgresql://user:pass@localhost:5432/investdb
REDIS_URL=redis://localhost:6379
MODEL_PATH=./data/models
CACHE_DIR=./data/cache
```

### Data Pipeline `.env`

```env
CELERY_BROKER_URL=redis://localhost:6379/0
CELERY_RESULT_BACKEND=redis://localhost:6379/0
DATABASE_URL=postgresql://user:pass@localhost:5432/investdb
ALPHA_VANTAGE_API_KEY=your-key
POLYGON_API_KEY=your-key
```
