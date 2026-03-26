"""
Price Prediction Engine

Uses ensemble of models for stock price prediction:
- LSTM for sequential patterns
- Prophet for trend and seasonality
- XGBoost for feature-based prediction
"""

import numpy as np
import pandas as pd
from typing import Dict, List, Optional, Tuple
from datetime import datetime, timedelta
from dataclasses import dataclass
from enum import Enum


class Signal(str, Enum):
    STRONG_BUY = "strong_buy"
    BUY = "buy"
    NEUTRAL = "neutral"
    SELL = "sell"
    STRONG_SELL = "strong_sell"


class Timeframe(str, Enum):
    ONE_DAY = "1d"
    ONE_WEEK = "1w"
    ONE_MONTH = "1m"
    THREE_MONTHS = "3m"
    SIX_MONTHS = "6m"
    ONE_YEAR = "1y"


@dataclass
class Prediction:
    symbol: str
    current_price: float
    predicted_price: float
    timeframe: Timeframe
    signal: Signal
    confidence_score: float
    target_price: float
    stop_loss: float
    price_range: Dict[str, float]
    factors: Dict
    prediction_date: datetime


class PricePredictor:
    """
    Ensemble price prediction engine.
    """

    def __init__(self):
        self.models = {}  # Would load pre-trained models
        self.feature_scaler = None
        self.price_scaler = None

    def predict(
        self,
        symbol: str,
        historical_data: pd.DataFrame,
        technical_indicators: pd.DataFrame,
        fundamental_data: Dict,
        sentiment_data: Optional[Dict],
        timeframe: Timeframe = Timeframe.ONE_WEEK
    ) -> Prediction:
        """
        Generate price prediction using ensemble of models.

        Args:
            symbol: Stock ticker
            historical_data: DataFrame with OHLCV data
            technical_indicators: DataFrame with technical indicators
            fundamental_data: Dict with fundamental metrics
            sentiment_data: Optional dict with sentiment scores
            timeframe: Prediction timeframe

        Returns:
            Prediction object
        """
        current_price = historical_data['close'].iloc[-1]

        # Get predictions from each model
        lstm_pred = self._predict_lstm(historical_data, timeframe)
        prophet_pred = self._predict_prophet(historical_data, timeframe)
        xgb_pred = self._predict_xgboost(
            historical_data,
            technical_indicators,
            fundamental_data,
            timeframe
        )

        # Ensemble prediction
        predicted_price = self._ensemble_predict(
            lstm_pred,
            prophet_pred,
            xgb_pred,
            current_price
        )

        # Calculate confidence
        confidence_score = self._calculate_confidence([lstm_pred, prophet_pred, xgb_pred])

        # Generate signal
        signal = self._generate_signal(current_price, predicted_price, confidence_score)

        # Calculate target and stop loss
        target_price, stop_loss = self._calculate_targets(
            current_price,
            predicted_price,
            signal,
            historical_data
        )

        # Price range (confidence interval)
        price_range = self._calculate_price_range(
            predicted_price,
            confidence_score,
            historical_data
        )

        # Factor analysis
        factors = self._analyze_factors(
            technical_indicators,
            fundamental_data,
            sentiment_data
        )

        return Prediction(
            symbol=symbol,
            current_price=round(current_price, 2),
            predicted_price=round(predicted_price, 2),
            timeframe=timeframe,
            signal=signal,
            confidence_score=round(confidence_score, 4),
            target_price=round(target_price, 2),
            stop_loss=round(stop_loss, 2),
            price_range={
                'low': round(price_range[0], 2),
                'high': round(price_range[1], 2)
            },
            factors=factors,
            prediction_date=datetime.now()
        )

    def _predict_lstm(
        self,
        historical_data: pd.DataFrame,
        timeframe: Timeframe
    ) -> float:
        """
        LSTM prediction (would use actual trained model).

        For now, simplified implementation using trend analysis.
        """
        prices = historical_data['close'].values[-60:]  # Last 60 days

        # Simple trend-based prediction
        returns = np.diff(prices) / prices[:-1]
        avg_return = np.mean(returns[-20:])  # Recent trend

        days_ahead = self._timeframe_to_days(timeframe)
        predicted_price = prices[-1] * (1 + avg_return) ** days_ahead

        return predicted_price

    def _predict_prophet(
        self,
        historical_data: pd.DataFrame,
        timeframe: Timeframe
    ) -> float:
        """
        Prophet prediction (would use actual Prophet model).

        For now, simplified seasonality + trend.
        """
        prices = historical_data['close'].values

        # Detrend
        x = np.arange(len(prices))
        z = np.polyfit(x, prices, 1)
        p = np.poly1d(z)
        trend = p(x)

        # Forecast
        days_ahead = self._timeframe_to_days(timeframe)
        future_trend = p(len(prices) + days_ahead)

        # Add seasonality (simplified)
        seasonality = prices[-1] - trend[-1]
        predicted_price = future_trend + seasonality

        return predicted_price

    def _predict_xgboost(
        self,
        historical_data: pd.DataFrame,
        technical_indicators: pd.DataFrame,
        fundamental_data: Dict,
        timeframe: Timeframe
    ) -> float:
        """
        XGBoost prediction based on features.

        For now, weighted feature-based prediction.
        """
        current_price = historical_data['close'].iloc[-1]

        # Extract features
        rsi = technical_indicators['rsi'].iloc[-1]
        sma_20 = technical_indicators['sma_20'].iloc[-1]
        sma_50 = technical_indicators['sma_50'].iloc[-1]
        macd = technical_indicators.get('macd', pd.Series([0])).iloc[-1]

        # Feature-based signals
        signals = []

        # RSI signal
        if rsi < 30:
            signals.append(0.05)  # Oversold, expect rise
        elif rsi > 70:
            signals.append(-0.05)  # Overbought, expect fall
        else:
            signals.append(0.01)

        # Moving average signal
        if current_price > sma_20 > sma_50:
            signals.append(0.03)  # Uptrend
        elif current_price < sma_20 < sma_50:
            signals.append(-0.03)  # Downtrend
        else:
            signals.append(0)

        # MACD signal
        if macd > 0:
            signals.append(0.02)
        else:
            signals.append(-0.02)

        # Fundamental signal
        pe_ratio = fundamental_data.get('pe_ratio', 20)
        if pe_ratio < 15:
            signals.append(0.03)  # Undervalued
        elif pe_ratio > 30:
            signals.append(-0.02)  # Overvalued
        else:
            signals.append(0.01)

        # Combine signals
        avg_signal = np.mean(signals)
        days_ahead = self._timeframe_to_days(timeframe)

        predicted_price = current_price * (1 + avg_signal * np.sqrt(days_ahead))

        return predicted_price

    def _ensemble_predict(
        self,
        lstm_pred: float,
        prophet_pred: float,
        xgb_pred: float,
        current_price: float
    ) -> float:
        """
        Combine predictions using weighted average.
        """
        # Weights based on model reliability
        weights = {
            'lstm': 0.40,
            'prophet': 0.30,
            'xgboost': 0.30
        }

        # Clamp extreme predictions
        predictions = [lstm_pred, prophet_pred, xgb_pred]
        clamped_predictions = [
            max(current_price * 0.7, min(p, current_price * 1.5))
            for p in predictions
        ]

        ensemble_price = (
            weights['lstm'] * clamped_predictions[0] +
            weights['prophet'] * clamped_predictions[1] +
            weights['xgboost'] * clamped_predictions[2]
        )

        return ensemble_price

    def _calculate_confidence(self, predictions: List[float]) -> float:
        """
        Calculate confidence based on model agreement.

        Higher agreement = higher confidence.
        """
        # Coefficient of variation (lower = more agreement)
        mean_pred = np.mean(predictions)
        std_pred = np.std(predictions)

        if mean_pred == 0:
            return 0.5

        cv = std_pred / abs(mean_pred)

        # Convert to confidence (0-1)
        # CV < 0.05 -> high confidence (0.9+)
        # CV > 0.20 -> low confidence (0.5-)
        if cv < 0.05:
            confidence = 0.95
        elif cv < 0.10:
            confidence = 0.85
        elif cv < 0.15:
            confidence = 0.75
        elif cv < 0.20:
            confidence = 0.65
        else:
            confidence = 0.50

        return confidence

    def _generate_signal(
        self,
        current_price: float,
        predicted_price: float,
        confidence: float
    ) -> Signal:
        """
        Generate trading signal based on prediction.
        """
        price_change_pct = (predicted_price - current_price) / current_price

        # Adjust thresholds based on confidence
        strong_threshold = 0.10 if confidence > 0.8 else 0.15
        moderate_threshold = 0.05 if confidence > 0.7 else 0.08

        if price_change_pct >= strong_threshold:
            return Signal.STRONG_BUY
        elif price_change_pct >= moderate_threshold:
            return Signal.BUY
        elif price_change_pct <= -strong_threshold:
            return Signal.STRONG_SELL
        elif price_change_pct <= -moderate_threshold:
            return Signal.SELL
        else:
            return Signal.NEUTRAL

    def _calculate_targets(
        self,
        current_price: float,
        predicted_price: float,
        signal: Signal,
        historical_data: pd.DataFrame
    ) -> Tuple[float, float]:
        """
        Calculate target price and stop loss.
        """
        # Calculate ATR (Average True Range) for stop loss
        atr = self._calculate_atr(historical_data)

        if signal in [Signal.STRONG_BUY, Signal.BUY]:
            # Bullish targets
            target_price = predicted_price * 1.05  # 5% above prediction
            stop_loss = current_price - (2 * atr)  # 2 ATR below current
        elif signal in [Signal.STRONG_SELL, Signal.SELL]:
            # Bearish targets
            target_price = predicted_price * 0.95  # 5% below prediction
            stop_loss = current_price + (2 * atr)  # 2 ATR above current
        else:
            # Neutral
            target_price = predicted_price
            stop_loss = current_price - (1.5 * atr)

        return target_price, max(0, stop_loss)

    def _calculate_price_range(
        self,
        predicted_price: float,
        confidence: float,
        historical_data: pd.DataFrame
    ) -> Tuple[float, float]:
        """
        Calculate confidence interval for prediction.
        """
        # Use historical volatility
        returns = historical_data['close'].pct_change().dropna()
        volatility = returns.std()

        # Confidence interval width based on confidence score
        # Lower confidence = wider range
        width_multiplier = (1 - confidence) * 2 + 0.5

        price_std = predicted_price * volatility * width_multiplier

        low = predicted_price - price_std
        high = predicted_price + price_std

        return (low, high)

    def _analyze_factors(
        self,
        technical_indicators: pd.DataFrame,
        fundamental_data: Dict,
        sentiment_data: Optional[Dict]
    ) -> Dict:
        """
        Analyze contributing factors to prediction.
        """
        # Technical analysis
        rsi = technical_indicators['rsi'].iloc[-1]
        current_price = technical_indicators['close'].iloc[-1]
        sma_50 = technical_indicators['sma_50'].iloc[-1]
        sma_200 = technical_indicators['sma_200'].iloc[-1]

        technical_score = 50
        technical_signal = "neutral"

        if current_price > sma_50 > sma_200 and 40 < rsi < 70:
            technical_score = 85
            technical_signal = "bullish"
        elif current_price < sma_50 < sma_200 or rsi > 80:
            technical_score = 35
            technical_signal = "bearish"
        elif current_price > sma_200:
            technical_score = 65
            technical_signal = "neutral_bullish"

        # Fundamental analysis
        pe_ratio = fundamental_data.get('pe_ratio', 20)
        roe = fundamental_data.get('roe', 0.15)
        revenue_growth = fundamental_data.get('revenue_growth', 0.10)

        fundamental_score = 50
        fundamental_signal = "neutral"

        if roe > 0.20 and revenue_growth > 0.15 and pe_ratio < 25:
            fundamental_score = 85
            fundamental_signal = "positive"
        elif roe < 0.10 or revenue_growth < 0 or pe_ratio > 35:
            fundamental_score = 40
            fundamental_signal = "negative"
        elif roe > 0.15 and revenue_growth > 0.08:
            fundamental_score = 70
            fundamental_signal = "positive"

        # Sentiment analysis
        sentiment_score = 50
        sentiment_signal = "neutral"

        if sentiment_data:
            news_sentiment = sentiment_data.get('news_sentiment', 0)
            social_sentiment = sentiment_data.get('social_sentiment', 0)

            avg_sentiment = (news_sentiment + social_sentiment) / 2

            if avg_sentiment > 0.3:
                sentiment_score = 75
                sentiment_signal = "positive"
            elif avg_sentiment < -0.3:
                sentiment_score = 35
                sentiment_signal = "negative"

        return {
            "technical": {
                "score": round(technical_score, 0),
                "signal": technical_signal,
                "details": {
                    "rsi": round(rsi, 2),
                    "trend": "above_ma" if current_price > sma_50 else "below_ma"
                }
            },
            "fundamental": {
                "score": round(fundamental_score, 0),
                "signal": fundamental_signal,
                "details": {
                    "pe_ratio": round(pe_ratio, 2),
                    "roe": round(roe * 100, 2),
                    "revenue_growth": round(revenue_growth * 100, 2)
                }
            },
            "sentiment": {
                "score": round(sentiment_score, 0),
                "signal": sentiment_signal
            }
        }

    def _calculate_atr(
        self,
        historical_data: pd.DataFrame,
        period: int = 14
    ) -> float:
        """
        Calculate Average True Range.
        """
        high = historical_data['high']
        low = historical_data['low']
        close = historical_data['close'].shift(1)

        tr1 = high - low
        tr2 = abs(high - close)
        tr3 = abs(low - close)

        tr = pd.concat([tr1, tr2, tr3], axis=1).max(axis=1)
        atr = tr.rolling(period).mean().iloc[-1]

        return atr

    def _timeframe_to_days(self, timeframe: Timeframe) -> int:
        """Convert timeframe to number of days."""
        mapping = {
            Timeframe.ONE_DAY: 1,
            Timeframe.ONE_WEEK: 7,
            Timeframe.ONE_MONTH: 30,
            Timeframe.THREE_MONTHS: 90,
            Timeframe.SIX_MONTHS: 180,
            Timeframe.ONE_YEAR: 365
        }
        return mapping.get(timeframe, 7)


def calculate_technical_indicators(df: pd.DataFrame) -> pd.DataFrame:
    """
    Calculate common technical indicators.
    """
    # Simple Moving Averages
    df['sma_20'] = df['close'].rolling(window=20).mean()
    df['sma_50'] = df['close'].rolling(window=50).mean()
    df['sma_200'] = df['close'].rolling(window=200).mean()

    # Exponential Moving Averages
    df['ema_12'] = df['close'].ewm(span=12, adjust=False).mean()
    df['ema_26'] = df['close'].ewm(span=26, adjust=False).mean()

    # RSI
    delta = df['close'].diff()
    gain = (delta.where(delta > 0, 0)).rolling(window=14).mean()
    loss = (-delta.where(delta < 0, 0)).rolling(window=14).mean()
    rs = gain / loss
    df['rsi'] = 100 - (100 / (1 + rs))

    # MACD
    df['macd'] = df['ema_12'] - df['ema_26']
    df['macd_signal'] = df['macd'].ewm(span=9, adjust=False).mean()
    df['macd_histogram'] = df['macd'] - df['macd_signal']

    # Bollinger Bands
    df['bollinger_middle'] = df['close'].rolling(window=20).mean()
    std = df['close'].rolling(window=20).std()
    df['bollinger_upper'] = df['bollinger_middle'] + (2 * std)
    df['bollinger_lower'] = df['bollinger_middle'] - (2 * std)

    # ATR
    high_low = df['high'] - df['low']
    high_close = abs(df['high'] - df['close'].shift())
    low_close = abs(df['low'] - df['close'].shift())
    ranges = pd.concat([high_low, high_close, low_close], axis=1)
    true_range = ranges.max(axis=1)
    df['atr'] = true_range.rolling(14).mean()

    return df
