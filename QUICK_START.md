# Quick Start Guide - AI Investment Dashboard

Get the AI Investment Dashboard running in **5 minutes** with Docker Compose.

---

## Prerequisites

- [Docker](https://docs.docker.com/get-docker/) installed
- [Docker Compose](https://docs.docker.com/compose/install/) installed
- 8GB RAM minimum
- 10GB free disk space

---

## Step 1: Clone Repository

```bash
git clone https://github.com/yourorg/finance-ai.git
cd finance-ai
```

---

## Step 2: Environment Setup

Create environment files from examples:

```bash
# Copy environment templates
cp frontend/.env.example frontend/.env.local
cp backend/.env.example backend/.env
cp ml-service/.env.example ml-service/.env
cp data-pipeline/.env.example data-pipeline/.env
```

**Edit `.env` files** and add your API keys:

### Backend `.env`
```env
# Required: Change these
JWT_SECRET=your-random-secret-key-min-32-chars
DATABASE_URL=postgresql://investuser:investpass@postgres:5432/investdb
REDIS_URL=redis://redis:6379

# Optional: Add your API keys for real data
ALPHA_VANTAGE_API_KEY=your-key  # Free at alphavantage.co
POLYGON_API_KEY=your-key         # Free tier at polygon.io
NEWS_API_KEY=your-key            # Free at newsapi.org
```

### Frontend `.env.local`
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3001
```

### ML Service `.env`
```env
DATABASE_URL=postgresql://investuser:investpass@postgres:5432/investdb
REDIS_URL=redis://redis:6379
```

---

## Step 3: Start Services

```bash
# Start all services with Docker Compose
docker-compose up -d

# This will start:
# - PostgreSQL database
# - Redis cache
# - Backend API
# - ML Service
# - Frontend
# - Data Pipeline (Celery worker)
```

**Wait 30-60 seconds** for all services to initialize.

Check status:
```bash
docker-compose ps
```

---

## Step 4: Initialize Database

```bash
# Run database migrations
docker-compose exec backend npm run migrate

# Seed with sample data (optional)
docker-compose exec backend npm run seed
```

---

## Step 5: Access Application

Open your browser and navigate to:

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Docs**: http://localhost:3001/api-docs
- **ML Service**: http://localhost:8000
- **ML API Docs**: http://localhost:8000/docs

---

## Step 6: Create Account

1. Go to http://localhost:3000
2. Click **Sign Up**
3. Fill in your details:
   - Email: your@email.com
   - Password: (min 8 characters)
   - Name: Your Name
4. Click **Create Account**
5. You're in!

---

## Step 7: Create Your First Portfolio

1. Click **"Create Portfolio"** on dashboard
2. Enter portfolio details:
   - Name: "My Portfolio"
   - Type: Taxable
   - Risk Tolerance: Balanced
3. Click **Save**

---

## Step 8: Add Holdings

1. Go to **Portfolio** page
2. Click **"Add Holding"**
3. Enter stock details:
   - Symbol: AAPL
   - Quantity: 10
   - Purchase Price: 150.00
4. Click **Add**
5. Watch your portfolio update in real-time!

---

## What's Next?

### Explore Features

✅ **Dashboard** - View portfolio overview
✅ **Market** - Search stocks, view live prices
✅ **AI Insights** - Get AI recommendations
✅ **Predictions** - See price predictions
✅ **Rebalance** - Get rebalancing suggestions
✅ **Watchlist** - Track stocks you're interested in
✅ **Goals** - Set investment goals

### Add More Data

The sample data includes basic market information. For real-time data:

1. **Get API Keys** (free tiers available):
   - [Alpha Vantage](https://www.alphavantage.co/support/#api-key) - Market data
   - [NewsAPI](https://newsapi.org/register) - News articles
   - [Polygon.io](https://polygon.io/) - Advanced market data

2. **Add to Backend `.env`**:
```env
ALPHA_VANTAGE_API_KEY=your-key
NEWS_API_KEY=your-key
```

3. **Restart backend**:
```bash
docker-compose restart backend
```

### Start Data Pipeline

Enable background jobs for automatic data updates:

```bash
# Start Celery worker (if not running)
docker-compose up -d celery-worker

# Check worker status
docker-compose logs -f celery-worker
```

---

## Troubleshooting

### Services won't start

**Check logs:**
```bash
docker-compose logs backend
docker-compose logs frontend
docker-compose logs ml-service
```

**Common issues:**
- Port already in use: Change ports in `docker-compose.yml`
- Out of memory: Increase Docker memory limit
- Database connection failed: Wait longer for postgres to initialize

### Database issues

**Reset database:**
```bash
docker-compose down -v  # WARNING: Deletes all data
docker-compose up -d
docker-compose exec backend npm run migrate
docker-compose exec backend npm run seed
```

### Frontend can't connect to backend

**Check backend is running:**
```bash
curl http://localhost:3001/health
```

**Should return:**
```json
{"status": "ok"}
```

### API keys not working

**Verify keys are set:**
```bash
docker-compose exec backend env | grep API_KEY
```

**Restart services after adding keys:**
```bash
docker-compose restart backend
```

---

## Useful Commands

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f ml-service
docker-compose logs -f frontend
```

### Stop Services
```bash
# Stop all services
docker-compose down

# Stop and remove volumes (deletes data)
docker-compose down -v
```

### Restart Services
```bash
# Restart all
docker-compose restart

# Restart specific service
docker-compose restart backend
```

### Access Database
```bash
# PostgreSQL CLI
docker-compose exec postgres psql -U investuser -d investdb

# Run queries
SELECT * FROM users;
SELECT * FROM portfolios;
\q  # Exit
```

### Access Redis
```bash
# Redis CLI
docker-compose exec redis redis-cli

# Check cached data
KEYS *
GET market:quote:AAPL
```

### Run Tests
```bash
# Backend tests
docker-compose exec backend npm test

# Frontend tests
docker-compose exec frontend npm test

# ML tests
docker-compose exec ml-service pytest
```

---

## Development Mode

For development with hot reload:

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend
```bash
cd backend
npm install
npm run dev
```

### ML Service
```bash
cd ml-service
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

---

## Sample API Requests

### Get Portfolio
```bash
# Login first to get token
TOKEN=$(curl -X POST http://localhost:3001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"demo123"}' \
  | jq -r '.accessToken')

# Get portfolios
curl http://localhost:3001/api/v1/portfolios \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Get Stock Quote
```bash
curl http://localhost:3001/api/v1/market/quotes?symbols=AAPL,MSFT \
  -H "Authorization: Bearer $TOKEN" | jq
```

### Get AI Prediction
```bash
curl http://localhost:3001/api/v1/ai/predictions/AAPL \
  -H "Authorization: Bearer $TOKEN" | jq
```

---

## Next Steps

1. **Read Documentation**
   - [System Architecture](docs/SYSTEM_ARCHITECTURE.md)
   - [API Design](docs/API_DESIGN.md)
   - [Implementation Roadmap](IMPLEMENTATION_ROADMAP.md)

2. **Explore Code**
   - Backend: `backend/src/`
   - Frontend: `frontend/src/`
   - ML Service: `ml-service/app/`

3. **Customize**
   - Modify UI theme
   - Add custom indicators
   - Train your own models
   - Add new features

4. **Deploy**
   - See [IMPLEMENTATION_ROADMAP.md](IMPLEMENTATION_ROADMAP.md) Phase 6
   - Configure production environment
   - Set up monitoring
   - Deploy to cloud

---

## Getting Help

- **Documentation**: Check `docs/` folder
- **Issues**: Open issue on GitHub
- **Community**: Join Discord (link in README)
- **Email**: support@investdash.com

---

## Success!

You now have a fully functional AI Investment Dashboard running locally.

**Enjoy exploring your portfolios with AI-powered insights!** 🚀📈

---

**Quick Reference**

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | Main UI |
| Backend | http://localhost:3001 | REST API |
| ML Service | http://localhost:8000 | AI/ML API |
| API Docs | http://localhost:3001/api-docs | API documentation |
| Database | localhost:5432 | PostgreSQL |
| Redis | localhost:6379 | Cache |

**Default Credentials (if using seed data)**:
- Email: `demo@example.com`
- Password: `demo123`

---

*Happy Investing! 📊*
