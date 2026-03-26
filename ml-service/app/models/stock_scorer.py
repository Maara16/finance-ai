"""
Stock Scoring System

Multi-factor scoring system for stocks based on:
- Fundamentals (35%)
- Growth (25%)
- Technical (20%)
- Momentum (10%)
- Risk (10%)
"""

import numpy as np
import pandas as pd
from typing import Dict, List, Optional
from dataclasses import dataclass
from enum import Enum


class Rating(str, Enum):
    A_PLUS = "A+"
    A = "A"
    A_MINUS = "A-"
    B_PLUS = "B+"
    B = "B"
    B_MINUS = "B-"
    C_PLUS = "C+"
    C = "C"
    D = "D"


@dataclass
class StockScore:
    symbol: str
    total_score: float
    rating: Rating
    fundamental_score: float
    growth_score: float
    technical_score: float
    momentum_score: float
    risk_score: float
    value_score: float
    quality_score: float
    sentiment_score: float
    explanation: Dict


class StockScorer:
    """
    Comprehensive stock scoring engine.
    """

    def __init__(self):
        # Industry median values (would be loaded from database)
        self.industry_medians = {
            'Technology': {'pe': 28, 'pb': 5.5, 'roe': 0.20},
            'Healthcare': {'pe': 22, 'pb': 3.5, 'roe': 0.15},
            'Financials': {'pe': 12, 'pb': 1.2, 'roe': 0.12},
            'Consumer': {'pe': 20, 'pb': 4.0, 'roe': 0.18},
        }

    def score_stock(
        self,
        symbol: str,
        fundamental_data: Dict,
        technical_data: Dict,
        sentiment_data: Optional[Dict] = None
    ) -> StockScore:
        """
        Calculate comprehensive stock score.

        Args:
            symbol: Stock ticker
            fundamental_data: Dict with fundamental metrics
            technical_data: Dict with technical indicators
            sentiment_data: Optional dict with sentiment scores

        Returns:
            StockScore object
        """
        # Calculate component scores
        fundamental_score = self._score_fundamentals(fundamental_data)
        growth_score = self._score_growth(fundamental_data)
        technical_score = self._score_technical(technical_data)
        momentum_score = self._score_momentum(technical_data)
        risk_score = self._score_risk(fundamental_data, technical_data)

        # Optional scores
        value_score = self._score_value(fundamental_data)
        quality_score = self._score_quality(fundamental_data)
        sentiment_score = self._score_sentiment(sentiment_data) if sentiment_data else 50

        # Calculate total score with weights
        total_score = (
            0.35 * fundamental_score +
            0.25 * growth_score +
            0.20 * technical_score +
            0.10 * momentum_score +
            0.10 * (100 - risk_score)  # Lower risk = higher score
        )

        # Assign rating
        rating = self._assign_rating(total_score)

        # Generate explanation
        explanation = self._generate_explanation(
            fundamental_data,
            technical_data,
            fundamental_score,
            growth_score,
            technical_score
        )

        return StockScore(
            symbol=symbol,
            total_score=round(total_score, 2),
            rating=rating,
            fundamental_score=round(fundamental_score, 2),
            growth_score=round(growth_score, 2),
            technical_score=round(technical_score, 2),
            momentum_score=round(momentum_score, 2),
            risk_score=round(risk_score, 2),
            value_score=round(value_score, 2),
            quality_score=round(quality_score, 2),
            sentiment_score=round(sentiment_score, 2),
            explanation=explanation
        )

    def _score_fundamentals(self, data: Dict) -> float:
        """
        Score fundamental metrics (0-100).

        Components:
        - Valuation (40%): P/E, P/B, P/S, PEG
        - Profitability (35%): ROE, ROA, Margins
        - Financial Health (25%): Debt ratios, Liquidity
        """
        valuation_score = self._score_valuation(data)
        profitability_score = self._score_profitability(data)
        health_score = self._score_financial_health(data)

        fundamental_score = (
            0.40 * valuation_score +
            0.35 * profitability_score +
            0.25 * health_score
        )

        return fundamental_score

    def _score_valuation(self, data: Dict) -> float:
        """Score valuation metrics."""
        sector = data.get('sector', 'Technology')
        industry_median = self.industry_medians.get(sector, self.industry_medians['Technology'])

        # P/E Ratio score (lower is better, but not too low)
        pe = data.get('pe_ratio', 25)
        median_pe = industry_median['pe']
        if pe < 0:
            pe_score = 30  # Negative earnings
        elif pe < median_pe * 0.7:
            pe_score = 70  # Might be undervalued or has issues
        elif pe <= median_pe * 1.2:
            pe_score = 100  # Good valuation
        elif pe <= median_pe * 1.5:
            pe_score = 80  # Slightly overvalued
        elif pe <= median_pe * 2.0:
            pe_score = 60  # Overvalued
        else:
            pe_score = 40  # Highly overvalued

        # P/B Ratio score
        pb = data.get('pb_ratio', 3.0)
        median_pb = industry_median['pb']
        if pb < median_pb * 0.8:
            pb_score = 85
        elif pb <= median_pb * 1.2:
            pb_score = 100
        elif pb <= median_pb * 1.5:
            pb_score = 75
        else:
            pb_score = 50

        # P/S Ratio score
        ps = data.get('ps_ratio', 5.0)
        if ps < 2.0:
            ps_score = 100
        elif ps < 5.0:
            ps_score = 80
        elif ps < 10.0:
            ps_score = 60
        else:
            ps_score = 40

        # PEG Ratio score (P/E to Growth)
        peg = data.get('peg_ratio', 1.5)
        if peg < 1.0:
            peg_score = 100  # Undervalued relative to growth
        elif peg < 1.5:
            peg_score = 85
        elif peg < 2.0:
            peg_score = 70
        else:
            peg_score = 50

        valuation_score = (
            0.30 * pe_score +
            0.25 * pb_score +
            0.25 * ps_score +
            0.20 * peg_score
        )

        return valuation_score

    def _score_profitability(self, data: Dict) -> float:
        """Score profitability metrics."""
        # ROE (Return on Equity)
        roe = data.get('roe', 0.15)
        if roe >= 0.25:
            roe_score = 100
        elif roe >= 0.20:
            roe_score = 90
        elif roe >= 0.15:
            roe_score = 75
        elif roe >= 0.10:
            roe_score = 60
        else:
            roe_score = max(0, roe * 500)  # Scale linearly below 0.10

        # ROA (Return on Assets)
        roa = data.get('roa', 0.08)
        if roa >= 0.15:
            roa_score = 100
        elif roa >= 0.10:
            roa_score = 85
        elif roa >= 0.05:
            roa_score = 70
        else:
            roa_score = max(0, roa * 1000)

        # Margins
        gross_margin = data.get('gross_margin', 0.40)
        operating_margin = data.get('operating_margin', 0.15)
        net_margin = data.get('net_margin', 0.10)

        margin_score = (
            self._score_margin(gross_margin, 0.30, 0.50, 0.70) * 0.30 +
            self._score_margin(operating_margin, 0.10, 0.20, 0.30) * 0.35 +
            self._score_margin(net_margin, 0.05, 0.15, 0.25) * 0.35
        )

        profitability_score = (
            0.40 * roe_score +
            0.30 * margin_score +
            0.30 * roa_score
        )

        return profitability_score

    def _score_financial_health(self, data: Dict) -> float:
        """Score financial health metrics."""
        # Debt to Equity
        debt_to_equity = data.get('debt_to_equity', 1.0)
        if debt_to_equity < 0.3:
            debt_score = 100
        elif debt_to_equity < 0.5:
            debt_score = 90
        elif debt_to_equity < 1.0:
            debt_score = 75
        elif debt_to_equity < 2.0:
            debt_score = 50
        else:
            debt_score = 30

        # Current Ratio
        current_ratio = data.get('current_ratio', 1.5)
        if current_ratio >= 2.0:
            current_score = 100
        elif current_ratio >= 1.5:
            current_score = 90
        elif current_ratio >= 1.0:
            current_score = 70
        else:
            current_score = 40

        # Quick Ratio
        quick_ratio = data.get('quick_ratio', 1.0)
        if quick_ratio >= 1.5:
            quick_score = 100
        elif quick_ratio >= 1.0:
            quick_score = 85
        elif quick_ratio >= 0.75:
            quick_score = 70
        else:
            quick_score = 50

        # Free Cash Flow
        fcf = data.get('free_cash_flow', 0)
        fcf_score = 100 if fcf > 0 else 50

        health_score = (
            0.40 * debt_score +
            0.30 * current_score +
            0.20 * quick_score +
            0.10 * fcf_score
        )

        return health_score

    def _score_growth(self, data: Dict) -> float:
        """
        Score growth metrics (0-100).

        Components:
        - Revenue growth (40%)
        - Earnings growth (35%)
        - EPS growth (25%)
        """
        revenue_growth = data.get('revenue_growth', 0.10)
        earnings_growth = data.get('earnings_growth', 0.12)
        eps_growth = data.get('eps_growth', 0.12)

        revenue_score = self._score_growth_rate(revenue_growth)
        earnings_score = self._score_growth_rate(earnings_growth)
        eps_score = self._score_growth_rate(eps_growth)

        growth_score = (
            0.40 * revenue_score +
            0.35 * earnings_score +
            0.25 * eps_score
        )

        return growth_score

    def _score_growth_rate(self, growth_rate: float) -> float:
        """Score a growth rate."""
        if growth_rate >= 0.30:
            return 100
        elif growth_rate >= 0.20:
            return 90
        elif growth_rate >= 0.15:
            return 80
        elif growth_rate >= 0.10:
            return 70
        elif growth_rate >= 0.05:
            return 60
        elif growth_rate >= 0:
            return 50
        else:
            return max(0, 50 + growth_rate * 200)  # Negative growth penalty

    def _score_technical(self, data: Dict) -> float:
        """
        Score technical indicators (0-100).

        Components:
        - Trend (40%): Moving averages, Price action
        - Momentum (35%): RSI, MACD
        - Volume (25%): Volume trends
        """
        trend_score = self._score_trend(data)
        momentum_score = self._score_momentum_indicators(data)
        volume_score = self._score_volume(data)

        technical_score = (
            0.40 * trend_score +
            0.35 * momentum_score +
            0.25 * volume_score
        )

        return technical_score

    def _score_trend(self, data: Dict) -> float:
        """Score trend indicators."""
        price = data.get('current_price', 100)
        sma_20 = data.get('sma_20', price)
        sma_50 = data.get('sma_50', price)
        sma_200 = data.get('sma_200', price)

        # Golden cross / Death cross
        if price > sma_20 > sma_50 > sma_200:
            ma_score = 100  # Strong uptrend
        elif price > sma_50 > sma_200:
            ma_score = 85
        elif price > sma_200:
            ma_score = 70
        elif price < sma_20 < sma_50 < sma_200:
            ma_score = 20  # Strong downtrend
        else:
            ma_score = 50

        # Price momentum
        if price > sma_20:
            momentum = 100
        else:
            momentum = 40

        trend_score = (ma_score + momentum) / 2
        return trend_score

    def _score_momentum_indicators(self, data: Dict) -> float:
        """Score momentum indicators."""
        # RSI
        rsi = data.get('rsi', 50)
        if 40 <= rsi <= 60:
            rsi_score = 100  # Neutral
        elif 30 <= rsi < 40:
            rsi_score = 85  # Slightly oversold (bullish)
        elif 60 < rsi <= 70:
            rsi_score = 85  # Slightly overbought (still bullish)
        elif rsi < 30:
            rsi_score = 70  # Oversold
        else:
            rsi_score = 60  # Overbought

        # MACD
        macd = data.get('macd', 0)
        macd_signal = data.get('macd_signal', 0)

        if macd > macd_signal > 0:
            macd_score = 100  # Bullish
        elif macd > macd_signal:
            macd_score = 80
        elif macd < macd_signal < 0:
            macd_score = 40  # Bearish
        else:
            macd_score = 60

        momentum_score = (0.60 * rsi_score + 0.40 * macd_score)
        return momentum_score

    def _score_volume(self, data: Dict) -> float:
        """Score volume trends."""
        volume = data.get('volume', 1000000)
        avg_volume = data.get('avg_volume', 1000000)

        volume_ratio = volume / avg_volume if avg_volume > 0 else 1.0

        if volume_ratio > 1.5:
            return 90  # High volume (interest)
        elif volume_ratio > 1.2:
            return 80
        elif volume_ratio > 0.8:
            return 70
        else:
            return 50  # Low volume

    def _score_momentum(self, data: Dict) -> float:
        """Score momentum (0-100)."""
        # Price momentum
        returns_1m = data.get('return_1m', 0)
        returns_3m = data.get('return_3m', 0)

        momentum_1m = self._score_return(returns_1m)
        momentum_3m = self._score_return(returns_3m)

        momentum_score = (0.60 * momentum_1m + 0.40 * momentum_3m)
        return momentum_score

    def _score_return(self, return_pct: float) -> float:
        """Score a return percentage."""
        if return_pct >= 0.15:
            return 100
        elif return_pct >= 0.10:
            return 90
        elif return_pct >= 0.05:
            return 80
        elif return_pct >= 0:
            return 70
        elif return_pct >= -0.05:
            return 60
        elif return_pct >= -0.10:
            return 40
        else:
            return 20

    def _score_risk(self, fundamental_data: Dict, technical_data: Dict) -> float:
        """
        Score risk (0-100, higher = riskier).

        Components:
        - Volatility (40%)
        - Beta (30%)
        - Debt levels (30%)
        """
        # Volatility
        volatility = technical_data.get('volatility', 0.25)
        if volatility < 0.15:
            vol_risk = 30
        elif volatility < 0.25:
            vol_risk = 50
        elif volatility < 0.40:
            vol_risk = 70
        else:
            vol_risk = 90

        # Beta
        beta = technical_data.get('beta', 1.0)
        beta_risk = min(100, abs(beta - 1.0) * 50 + 50)

        # Debt
        debt_to_equity = fundamental_data.get('debt_to_equity', 1.0)
        if debt_to_equity < 0.5:
            debt_risk = 20
        elif debt_to_equity < 1.0:
            debt_risk = 40
        elif debt_to_equity < 2.0:
            debt_risk = 70
        else:
            debt_risk = 90

        risk_score = (
            0.40 * vol_risk +
            0.30 * beta_risk +
            0.30 * debt_risk
        )

        return risk_score

    def _score_value(self, data: Dict) -> float:
        """Score value metrics."""
        pe = data.get('pe_ratio', 25)
        pb = data.get('pb_ratio', 3.0)

        # Lower P/E and P/B = better value
        pe_value = max(0, 100 - pe * 2)
        pb_value = max(0, 100 - pb * 15)

        return (pe_value + pb_value) / 2

    def _score_quality(self, data: Dict) -> float:
        """Score quality metrics."""
        roe = data.get('roe', 0.15)
        debt_to_equity = data.get('debt_to_equity', 1.0)
        current_ratio = data.get('current_ratio', 1.5)

        roe_quality = min(100, roe * 400)
        debt_quality = 100 if debt_to_equity < 0.5 else 100 - min(100, debt_to_equity * 40)
        liquidity_quality = min(100, current_ratio * 60)

        return (roe_quality + debt_quality + liquidity_quality) / 3

    def _score_sentiment(self, data: Dict) -> float:
        """Score sentiment."""
        news_sentiment = data.get('news_sentiment', 0)  # -1 to 1
        social_sentiment = data.get('social_sentiment', 0)  # -1 to 1

        # Convert -1 to 1 scale to 0 to 100
        news_score = (news_sentiment + 1) * 50
        social_score = (social_sentiment + 1) * 50

        return (news_score + social_score) / 2

    def _score_margin(self, margin: float, low: float, mid: float, high: float) -> float:
        """Score a margin metric."""
        if margin >= high:
            return 100
        elif margin >= mid:
            return 80
        elif margin >= low:
            return 60
        else:
            return max(0, margin / low * 60)

    def _assign_rating(self, score: float) -> Rating:
        """Assign letter rating based on score."""
        if score >= 90:
            return Rating.A_PLUS
        elif score >= 85:
            return Rating.A
        elif score >= 80:
            return Rating.A_MINUS
        elif score >= 75:
            return Rating.B_PLUS
        elif score >= 70:
            return Rating.B
        elif score >= 65:
            return Rating.B_MINUS
        elif score >= 60:
            return Rating.C_PLUS
        elif score >= 55:
            return Rating.C
        else:
            return Rating.D

    def _generate_explanation(
        self,
        fundamental_data: Dict,
        technical_data: Dict,
        fundamental_score: float,
        growth_score: float,
        technical_score: float
    ) -> Dict:
        """Generate human-readable explanation."""
        strengths = []
        concerns = []

        # Fundamental strengths/concerns
        roe = fundamental_data.get('roe', 0)
        if roe > 0.20:
            strengths.append(f"Strong profitability (ROE: {roe*100:.1f}%)")
        elif roe < 0.10:
            concerns.append(f"Low profitability (ROE: {roe*100:.1f}%)")

        revenue_growth = fundamental_data.get('revenue_growth', 0)
        if revenue_growth > 0.15:
            strengths.append(f"Strong revenue growth ({revenue_growth*100:.1f}% YoY)")
        elif revenue_growth < 0:
            concerns.append(f"Declining revenue ({revenue_growth*100:.1f}% YoY)")

        debt_to_equity = fundamental_data.get('debt_to_equity', 1.0)
        if debt_to_equity < 0.5:
            strengths.append(f"Solid balance sheet (Low debt)")
        elif debt_to_equity > 2.0:
            concerns.append(f"High debt levels (D/E: {debt_to_equity:.2f})")

        # Valuation
        pe = fundamental_data.get('pe_ratio', 25)
        if pe > 30:
            concerns.append(f"High valuation (P/E: {pe:.1f})")
        elif pe < 15:
            strengths.append(f"Attractive valuation (P/E: {pe:.1f})")

        # Technical
        rsi = technical_data.get('rsi', 50)
        if rsi < 30:
            strengths.append("Oversold (potential bounce)")
        elif rsi > 70:
            concerns.append("Overbought (potential correction)")

        return {
            "strengths": strengths,
            "concerns": concerns,
            "scores": {
                "fundamental": round(fundamental_score, 1),
                "growth": round(growth_score, 1),
                "technical": round(technical_score, 1)
            }
        }
