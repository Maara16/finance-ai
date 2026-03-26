# Indian Markets ML Learning Roadmap

> Beginner-friendly, step-by-step guide to improve this project with a focus on Indian markets (NSE/BSE).

---

## Phase 1: Foundation (Week 1-2) — Learn the Basics

**Goal:** Understand Python data tools and Indian market data.

### Step 1 — Setup your environment

```bash
pip install pandas numpy matplotlib yfinance jupyter
```

### Step 2 — Fetch Indian stock data (your first real code)

Create a file: `ml-service/notebooks/exploratory/01_indian_markets_basics.ipynb`

```python
import yfinance as yf
import pandas as pd

# Indian stocks use .NS (NSE) or .BO (BSE) suffix
tata = yf.download("TCS.NS", start="2022-01-01", end="2024-01-01")
nifty = yf.download("^NSEI", start="2022-01-01", end="2024-01-01")  # NIFTY 50

print(tata.head())
print(tata.describe())
```

### Step 3 — Learn to visualize

```python
import matplotlib.pyplot as plt
tata['Close'].plot(title="TCS Stock Price")
plt.show()
```

**Practice:** Download and explore 5 Indian stocks: `TCS.NS`, `RELIANCE.NS`, `HDFCBANK.NS`, `INFY.NS`, `WIPRO.NS`

---

## Phase 2: Fix the Stub Models (Week 3-4) — Real ML Begins

**Goal:** Replace the fake placeholder implementations with actual working code.

### Step 4 — Fix the Stock Scorer for India

The current scorer (`ml-service/app/models/stock_scorer.py`) has hardcoded US-based industry medians. India has different norms. Replace them:

```python
# ml-service/app/models/stock_scorer.py
self.industry_medians = {
    'Technology': {'pe': 25, 'pb': 6.0, 'roe': 0.22},  # TCS, Infosys norms
    'Banking':    {'pe': 15, 'pb': 2.0, 'roe': 0.14},  # HDFC, ICICI norms
    'FMCG':       {'pe': 45, 'pb': 8.0, 'roe': 0.30},  # HUL, ITC norms
    'Auto':       {'pe': 20, 'pb': 3.0, 'roe': 0.15},  # Maruti, Tata Motors
    'Pharma':     {'pe': 28, 'pb': 4.0, 'roe': 0.18},  # Sun Pharma, Dr Reddy
    'Energy':     {'pe': 12, 'pb': 1.5, 'roe': 0.12},  # ONGC, Coal India
    'Metals':     {'pe': 10, 'pb': 1.2, 'roe': 0.10},  # Tata Steel, JSW
    'Telecom':    {'pe': 30, 'pb': 3.5, 'roe': 0.08},  # Airtel, Jio
}
```

### Step 5 — Run real technical indicators on Indian data

The math in `ml-service/app/models/price_predictor.py` is correct — practice running it on real data:

```python
# In a Jupyter notebook: ml-service/notebooks/exploratory/02_technical_indicators.ipynb
import yfinance as yf

df = yf.download("RELIANCE.NS", start="2022-01-01", end="2024-01-01")
df.columns = df.columns.droplevel(1)  # yfinance quirk
df.columns = df.columns.str.lower()

# Calculate RSI
delta = df['close'].diff()
gain = delta.where(delta > 0, 0).rolling(14).mean()
loss = -delta.where(delta < 0, 0).rolling(14).mean()
df['rsi'] = 100 - (100 / (1 + gain / loss))

# Plot it
df[['close', 'rsi']].plot(subplots=True, title="Reliance: Price & RSI")
```

---

## Phase 3: Build Real ML Models (Week 5-7)

**Goal:** Replace the 3 stub models in `price_predictor.py` with real trained models — one at a time.

### Step 6 — Build real XGBoost (start here — easiest)

```bash
pip install xgboost scikit-learn
```

Create `ml-service/notebooks/training/03_xgboost_nifty.ipynb`:

```python
import yfinance as yf
import pandas as pd
import numpy as np
from xgboost import XGBClassifier
from sklearn.metrics import accuracy_score

# Download NIFTY 50 data
df = yf.download("^NSEI", start="2020-01-01", end="2024-01-01")
df.columns = df.columns.droplevel(1)
df.columns = df.columns.str.lower()

# Create features
df['return_1d']  = df['close'].pct_change()
df['return_5d']  = df['close'].pct_change(5)
df['return_10d'] = df['close'].pct_change(10)
df['sma_20']     = df['close'].rolling(20).mean()
df['sma_50']     = df['close'].rolling(50).mean()
delta = df['close'].diff()
gain = delta.where(delta > 0, 0).rolling(14).mean()
loss = -delta.where(delta < 0, 0).rolling(14).mean()
df['rsi'] = 100 - (100 / (1 + gain / loss))

# Target: will price go UP tomorrow? (1 = yes, 0 = no)
df['target'] = (df['close'].shift(-1) > df['close']).astype(int)
df = df.dropna()

# Train/test split — NEVER shuffle time series data!
features = ['return_1d', 'return_5d', 'return_10d', 'sma_20', 'sma_50', 'rsi']
X = df[features]
y = df['target']

split = int(len(df) * 0.80)
X_train, X_test = X[:split], X[split:]
y_train, y_test = y[:split], y[split:]

# Train
model = XGBClassifier(n_estimators=100, max_depth=4, learning_rate=0.05)
model.fit(X_train, y_train)

# Evaluate
accuracy = accuracy_score(y_test, model.predict(X_test))
print(f"Accuracy: {accuracy:.2%}")
# Note: 52-55% accuracy on direction is actually good for stocks!
```

### Step 7 — Build real Prophet for NIFTY

```bash
pip install prophet
```

Create `ml-service/notebooks/training/04_prophet_nifty.ipynb`:

```python
from prophet import Prophet
import yfinance as yf

df = yf.download("^NSEI", start="2020-01-01", end="2024-01-01")
df.columns = df.columns.droplevel(1)
df.columns = df.columns.str.lower()

# Prophet requires columns named 'ds' and 'y'
prophet_df = df[['close']].reset_index()
prophet_df.columns = ['ds', 'y']

split = int(len(prophet_df) * 0.80)

model = Prophet(daily_seasonality=False, weekly_seasonality=True)
model.fit(prophet_df[:split])

# Predict next 30 days
future = model.make_future_dataframe(periods=30)
forecast = model.predict(future)
model.plot(forecast)
```

### Step 8 — Build real LSTM (hardest — do this last)

```bash
pip install tensorflow
```

Create `ml-service/notebooks/training/05_lstm_nifty.ipynb`:

```python
import numpy as np
import yfinance as yf
from sklearn.preprocessing import MinMaxScaler
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense

df = yf.download("^NSEI", start="2020-01-01", end="2024-01-01")
df.columns = df.columns.droplevel(1)
df.columns = df.columns.str.lower()

prices = df['close'].values.reshape(-1, 1)
scaler = MinMaxScaler()
prices_scaled = scaler.fit_transform(prices)

# Create sequences: use last 60 days to predict next day
SEQ_LEN = 60
X_lstm, y_lstm = [], []
for i in range(SEQ_LEN, len(prices_scaled)):
    X_lstm.append(prices_scaled[i-SEQ_LEN:i])
    y_lstm.append(prices_scaled[i])

X_lstm = np.array(X_lstm)
y_lstm = np.array(y_lstm)

split = int(len(X_lstm) * 0.80)

model = Sequential([
    LSTM(50, return_sequences=True, input_shape=(SEQ_LEN, 1)),
    LSTM(50),
    Dense(1)
])
model.compile(optimizer='adam', loss='mse')
model.fit(X_lstm[:split], y_lstm[:split], epochs=20, batch_size=32, validation_split=0.1)
```

---

## Phase 4: Wire Models Back Into the Project (Week 8-9)

**Goal:** Replace stubs in `ml-service/app/models/price_predictor.py` with your trained models.

### Step 9 — Save your trained models

```python
import joblib

# Save XGBoost model
joblib.dump(model, 'ml-service/data/models/xgboost_nifty.pkl')

# Save LSTM model
model.save('ml-service/data/models/lstm_nifty.h5')

# Save the scaler too (needed for inverse transform)
joblib.dump(scaler, 'ml-service/data/models/lstm_scaler.pkl')
```

### Step 10 — Update `_predict_xgboost` to load the real model

In `ml-service/app/models/price_predictor.py`, replace the stub with:

```python
def _predict_xgboost(self, historical_data, technical_indicators, fundamental_data, timeframe):
    import joblib
    model = joblib.load('data/models/xgboost_nifty.pkl')

    features = pd.DataFrame([{
        'return_1d':  historical_data['close'].pct_change().iloc[-1],
        'return_5d':  historical_data['close'].pct_change(5).iloc[-1],
        'return_10d': historical_data['close'].pct_change(10).iloc[-1],
        'sma_20':     technical_indicators['sma_20'].iloc[-1],
        'sma_50':     technical_indicators['sma_50'].iloc[-1],
        'rsi':        technical_indicators['rsi'].iloc[-1],
    }])

    direction = model.predict(features)[0]  # 1 = up, 0 = down
    current_price = historical_data['close'].iloc[-1]
    days_ahead = self._timeframe_to_days(timeframe)

    change = 0.005 if direction == 1 else -0.005
    return current_price * (1 + change * days_ahead)
```

---

## Phase 5: Indian Market Specifics (Week 10+)

**Goal:** Make your models smarter about India-specific events and patterns.

### Step 11 — Add India-native data sources

| Source | What it gives | Cost |
|--------|--------------|------|
| `yfinance` + `.NS` / `.BO` suffix | Historical OHLCV prices | Free |
| `nsepy` library | NSE-specific data | Free |
| Zerodha Kite API | Live data + order placement | Free for users |
| Upstox API | Live data + trading | Free for users |
| Screener.in | Fundamental data (manual) | Free |
| Tickertape | Fundamental data | Free tier |

```bash
pip install nsepy
```

```python
from nsepy import get_history
from datetime import date

# Get TCS data directly from NSE
tcs = get_history(symbol="TCS", start=date(2022, 1, 1), end=date(2024, 1, 1))
print(tcs.head())
```

### Step 12 — Add India-specific features to your models

```python
# These features improve prediction accuracy for Indian markets

df['is_fno_expiry_week'] = (df.index.weekday == 3).astype(int)  # Thursday = F&O expiry
df['month'] = df.index.month
df['is_budget_month'] = (df.index.month == 2).astype(int)  # Feb 1 = Union Budget
df['is_diwali_season'] = df.index.month.isin([10, 11]).astype(int)  # Rally season
df['quarter'] = df.index.quarter  # Q1 results = Jul, Q2 = Oct, Q3 = Jan, Q4 = Apr
```

### Step 13 — Indian indices to track (add to your data pipeline)

```python
indian_indices = {
    '^NSEI':    'NIFTY 50',
    '^BSESN':   'SENSEX',
    '^NSEBANK': 'NIFTY Bank',
    'NIFTYMID150.NS': 'NIFTY Midcap 150',
}

indian_sectors = {
    '^CNXIT':  'NIFTY IT',
    '^CNXPHARMA': 'NIFTY Pharma',
    '^CNXFMCG': 'NIFTY FMCG',
    '^CNXAUTO': 'NIFTY Auto',
    '^CNXMETAL': 'NIFTY Metal',
}
```

---

## Priority Order (Quick Summary)

```
Week 1-2:  Jupyter setup + download NIFTY/stock data + plot charts
Week 3-4:  Fix industry medians + run technical indicators on real data
Week 5-6:  Build XGBoost model on NIFTY 50 — get it to 52%+ accuracy
Week 7:    Add Prophet model
Week 8:    Add LSTM model
Week 9:    Save models + wire into price_predictor.py
Week 10+:  Add Indian-specific features + explore NSE/Kite API
```

---

## Key Things to Remember as a Beginner

1. **Never shuffle time series data** — always split by time (first 80% train, last 20% test)
2. **52-55% direction accuracy is good** for stock prediction — don't expect 90%
3. **Start with notebooks** — only move code into the project once it works
4. **Backtest before trusting** — a model that looks great in training can fail in the real world
5. **This is for learning** — never make real financial decisions based on model output alone

---

## Free Learning Resources

- [fast.ai Practical Deep Learning](https://course.fast.ai/) — best free ML course
- [Zerodha Varsity](https://zerodha.com/varsity/) — Indian markets fundamentals (free)
- [NSE Official Website](https://www.nseindia.com/) — historical data downloads
- [Screener.in](https://www.screener.in/) — free Indian stock fundamentals

---

_Last Updated: 2026-03-13_
