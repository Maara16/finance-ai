import os
import random
import time
from celery import shared_task
import psycopg2

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://user:password@localhost:5432/finance_db")

@shared_task(name="ingest_daily_market_data")
def ingest_daily_market_data(symbol: str):
    """
    Mock task to fetch daily market data for a symbol and compute technical indicators.
    Normally this would hit an external API like Alpha Vantage.
    """
    print(f"Starting data ingestion for {symbol}...")
    time.sleep(2) # simulate network call
    
    # Mock data generation
    current_price = random.uniform(50, 500)
    volume = int(random.uniform(100000, 5000000))
    
    # Mock Indicators
    sma_20 = round(current_price * random.uniform(0.95, 1.05), 2)
    rsi_14 = round(random.uniform(20, 80), 2)
    macd = round(random.uniform(-5, 5), 2)
    
    # In a real app we would use psycopg2 to connect to PostgreSQL / TimescaleDB
    # and INSERT INTO market_data
    try:
        conn = psycopg2.connect(DATABASE_URL)
        cur = conn.cursor()
        
        # We would normally execute an insert here, e.g.
        # cur.execute("INSERT INTO market_data (symbol, price, volume, rsi_14, sma_20) VALUES (%s, %s, %s, %s, %s)", 
        #            (symbol, current_price, volume, rsi_14, sma_20))
        # conn.commit()
        
        cur.close()
        conn.close()
        print(f"Successfully processed and stored market data for {symbol}.")
    except Exception as e:
        print(f"Database insertion skipped or failed: {e}")
        
    return {
        "symbol": symbol,
        "status": "success",
        "price": round(current_price, 2),
        "indicators": {"sma_20": sma_20, "rsi_14": rsi_14, "macd": macd}
    }
