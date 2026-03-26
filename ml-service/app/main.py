from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Any
import random
from datetime import datetime, timedelta

app = FastAPI(title="Finance AI ML Service")

class PortfolioHolding(BaseModel):
    symbol: str
    quantity: float
    value: float

class PortfolioAnalysisRequest(BaseModel):
    holdings: List[PortfolioHolding]

class RebalanceRequest(BaseModel):
    holdings: List[PortfolioHolding]
    target_risk: str  # conservative, moderate, aggressive

@app.get("/health")
def health_check():
    return {"status": "OK", "service": "ML Service"}

@app.post("/api/ml/portfolio-analyze")
def analyze_portfolio(req: PortfolioAnalysisRequest):
    if not req.holdings:
        raise HTTPException(status_code=400, detail="Portfolio is empty")
    
    total_val = sum(h.value for h in req.holdings)
    # Mocking Herfindahl-Hirschman Index for diversification
    hhi = sum((h.value / total_val)**2 for h in req.holdings) if total_val > 0 else 0
    
    # Heuristics based score
    health_score = max(0, min(100, int(100 - (hhi * 50))))
    return {
        "health_score": health_score,
        "diversification_index": hhi,
        "risk_level": "High" if hhi > 0.4 else ("Medium" if hhi > 0.2 else "Low"),
        "recommendation": "Consider adding uncorrelated assets to improve diversification." if hhi > 0.3 else "Portfolio is well diversified."
    }

@app.get("/api/ml/score/{symbol}")
def stock_score(symbol: str):
    # Mock ML scoring
    return {
        "symbol": symbol.upper(),
        "overall_score": random.randint(40, 95),
        "components": {
            "technical": random.randint(30, 90),
            "fundamental": random.randint(40, 95),
            "momentum": random.randint(20, 99)
        }
    }

@app.get("/api/ml/predict/{symbol}")
def predict_price(symbol: str, days: int = 30):
    # Mock time series prediction (e.g. Prophet/LSTM output)
    base_price = random.uniform(50, 500)
    predictions = []
    current_date = datetime.now()
    
    for i in range(days):
        base_price *= (1 + random.uniform(-0.02, 0.025))
        predictions.append({
            "date": (current_date + timedelta(days=i)).strftime("%Y-%m-%d"),
            "predicted_price": round(base_price, 2),
            "lower_bound": round(base_price * 0.95, 2),
            "upper_bound": round(base_price * 1.05, 2)
        })
        
    return {
        "symbol": symbol.upper(),
        "forecast_days": days,
        "predictions": predictions
    }

@app.get("/api/ml/sentiment/{symbol}")
def analyze_sentiment(symbol: str):
    # Mock NLP sentiment analysis
    score = random.uniform(-1, 1)
    return {
        "symbol": symbol.upper(),
        "sentiment_score": round(score, 3),
        "classification": "Bullish" if score > 0.3 else ("Bearish" if score < -0.3 else "Neutral"),
        "confidence": round(random.uniform(0.6, 0.99), 2)
    }

@app.post("/api/ml/rebalance")
def suggest_rebalance(req: RebalanceRequest):
    # Mock rebalancing logic
    trades = []
    for h in req.holdings:
        if random.random() > 0.5:
            action = "SELL" if random.random() > 0.5 else "BUY"
            trades.append({
                "symbol": h.symbol,
                "action": action,
                "suggested_quantity": round(h.quantity * random.uniform(0.1, 0.5), 2),
                "reasoning": f"Asset deviates significantly from {req.target_risk} allocation targets."
            })
            
    return {
        "target_risk": req.target_risk,
        "suggested_trades": trades
    }
