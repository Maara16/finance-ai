"""
Portfolio Analyzer Module

Analyzes portfolio health, diversification, risk, and generates insights.
"""

import numpy as np
import pandas as pd
from typing import Dict, List, Optional, Tuple
from datetime import datetime, timedelta
from dataclasses import dataclass


@dataclass
class PortfolioMetrics:
    health_score: float
    diversification_score: float
    risk_score: float
    expected_return: float
    volatility: float
    sharpe_ratio: float
    beta: float
    alpha: float


@dataclass
class Insight:
    insight_id: str
    insight_type: str
    title: str
    description: str
    priority: int
    actionable: bool
    action_items: List[Dict]
    impact_score: float


class PortfolioAnalyzer:
    """
    Comprehensive portfolio analysis engine.
    """

    def __init__(self, risk_free_rate: float = 0.045):
        self.risk_free_rate = risk_free_rate

    def analyze(
        self,
        holdings: pd.DataFrame,
        returns_history: pd.DataFrame,
        benchmark_returns: pd.Series,
        user_risk_tolerance: str
    ) -> Tuple[PortfolioMetrics, List[Insight]]:
        """
        Perform comprehensive portfolio analysis.

        Args:
            holdings: DataFrame with columns [symbol, quantity, current_price, sector, asset_class]
            returns_history: DataFrame with daily returns for each holding
            benchmark_returns: Series with benchmark daily returns
            user_risk_tolerance: 'conservative', 'moderate', 'balanced', 'growth', 'aggressive'

        Returns:
            Tuple of (PortfolioMetrics, List[Insight])
        """
        # Calculate portfolio metrics
        metrics = self._calculate_metrics(
            holdings,
            returns_history,
            benchmark_returns
        )

        # Generate insights
        insights = self._generate_insights(
            holdings,
            metrics,
            user_risk_tolerance
        )

        return metrics, insights

    def _calculate_metrics(
        self,
        holdings: pd.DataFrame,
        returns_history: pd.DataFrame,
        benchmark_returns: pd.Series
    ) -> PortfolioMetrics:
        """Calculate all portfolio metrics."""

        # Calculate weights
        holdings['value'] = holdings['quantity'] * holdings['current_price']
        total_value = holdings['value'].sum()
        holdings['weight'] = holdings['value'] / total_value

        # Portfolio returns
        portfolio_returns = (returns_history * holdings['weight'].values).sum(axis=1)

        # Expected return (annualized)
        expected_return = portfolio_returns.mean() * 252

        # Volatility (annualized)
        volatility = portfolio_returns.std() * np.sqrt(252)

        # Sharpe Ratio
        sharpe_ratio = (expected_return - self.risk_free_rate) / volatility

        # Beta and Alpha
        beta = self._calculate_beta(portfolio_returns, benchmark_returns)
        alpha = self._calculate_alpha(expected_return, beta, benchmark_returns.mean() * 252)

        # Health Score
        health_score = self._calculate_health_score(holdings, portfolio_returns, sharpe_ratio)

        # Diversification Score
        diversification_score = self._calculate_diversification_score(holdings)

        # Risk Score
        risk_score = self._calculate_risk_score(holdings, volatility, diversification_score)

        return PortfolioMetrics(
            health_score=round(health_score, 2),
            diversification_score=round(diversification_score, 2),
            risk_score=round(risk_score, 2),
            expected_return=round(expected_return * 100, 2),
            volatility=round(volatility * 100, 2),
            sharpe_ratio=round(sharpe_ratio, 2),
            beta=round(beta, 2),
            alpha=round(alpha * 100, 2)
        )

    def _calculate_health_score(
        self,
        holdings: pd.DataFrame,
        returns: pd.Series,
        sharpe_ratio: float
    ) -> float:
        """
        Calculate portfolio health score (0-100).

        Components:
        - 30% Diversification
        - 25% Risk-adjusted returns (Sharpe)
        - 20% Asset allocation quality
        - 15% Cost efficiency
        - 10% Liquidity
        """
        diversification_score = self._calculate_diversification_score(holdings)
        sharpe_score = self._normalize_sharpe_ratio(sharpe_ratio)
        allocation_score = self._score_asset_allocation(holdings)
        cost_score = self._score_cost_efficiency(holdings)
        liquidity_score = self._score_liquidity(holdings)

        health_score = (
            0.30 * diversification_score +
            0.25 * sharpe_score +
            0.20 * allocation_score +
            0.15 * cost_score +
            0.10 * liquidity_score
        )

        return health_score

    def _calculate_diversification_score(self, holdings: pd.DataFrame) -> float:
        """
        Calculate diversification score based on:
        - Sector concentration
        - Single stock concentration
        - Number of holdings
        - HHI (Herfindahl-Hirschman Index)
        """
        # Sector concentration penalty
        sector_weights = holdings.groupby('sector')['weight'].sum()
        max_sector_weight = sector_weights.max()
        sector_score = 100 * (1 - max(0, (max_sector_weight - 0.35) / 0.65))

        # Single stock concentration penalty
        max_stock_weight = holdings['weight'].max()
        stock_score = 100 * (1 - max(0, (max_stock_weight - 0.15) / 0.85))

        # Number of holdings score
        num_holdings = len(holdings)
        if num_holdings < 5:
            holdings_score = 50
        elif num_holdings < 10:
            holdings_score = 70
        elif num_holdings < 20:
            holdings_score = 90
        else:
            holdings_score = 100

        # HHI (lower is better)
        hhi = (holdings['weight'] ** 2).sum()
        hhi_score = 100 * (1 - min(hhi, 1))

        diversification_score = (
            0.35 * sector_score +
            0.30 * stock_score +
            0.20 * holdings_score +
            0.15 * hhi_score
        )

        return diversification_score

    def _calculate_risk_score(
        self,
        holdings: pd.DataFrame,
        volatility: float,
        diversification_score: float
    ) -> float:
        """
        Calculate risk score (0-10, higher = riskier).

        Components:
        - Volatility risk (35%)
        - Concentration risk (25%)
        - Market risk (20%)
        - Liquidity risk (20%)
        """
        # Volatility risk (normalized to 0-10)
        volatility_risk = min(10, volatility * 100 / 3)

        # Concentration risk (inverse of diversification)
        concentration_risk = 10 * (1 - diversification_score / 100)

        # Market risk (based on beta if available)
        # Placeholder: use sector risk
        market_risk = self._score_market_risk(holdings)

        # Liquidity risk
        liquidity_risk = self._score_liquidity_risk(holdings)

        risk_score = (
            0.35 * volatility_risk +
            0.25 * concentration_risk +
            0.20 * market_risk +
            0.20 * liquidity_risk
        )

        return risk_score

    def _score_asset_allocation(self, holdings: pd.DataFrame) -> float:
        """Score asset allocation quality."""
        # Get asset class weights
        asset_weights = holdings.groupby('asset_class')['weight'].sum()

        # Ideal allocation (can be customized)
        ideal_allocation = {
            'stock': 0.60,
            'etf': 0.25,
            'bond': 0.10,
            'cash': 0.05
        }

        # Calculate deviation from ideal
        total_deviation = 0
        for asset_class, ideal_weight in ideal_allocation.items():
            actual_weight = asset_weights.get(asset_class, 0)
            total_deviation += abs(actual_weight - ideal_weight)

        # Score (lower deviation = higher score)
        score = 100 * (1 - total_deviation / 2)
        return max(0, score)

    def _score_cost_efficiency(self, holdings: pd.DataFrame) -> float:
        """Score portfolio cost efficiency."""
        # For now, simple implementation
        # In production, would consider expense ratios, trading costs
        if 'expense_ratio' in holdings.columns:
            weighted_expense = (holdings['expense_ratio'] * holdings['weight']).sum()
            score = 100 * (1 - min(weighted_expense / 0.01, 1))
        else:
            score = 85  # Default score

        return score

    def _score_liquidity(self, holdings: pd.DataFrame) -> float:
        """Score portfolio liquidity."""
        if 'avg_volume' in holdings.columns:
            # Higher volume = better liquidity
            holdings['liquidity_score'] = holdings['avg_volume'].apply(
                lambda x: 100 if x > 1000000 else 80 if x > 100000 else 60 if x > 10000 else 40
            )
            weighted_liquidity = (holdings['liquidity_score'] * holdings['weight']).sum()
            return weighted_liquidity
        else:
            return 75  # Default score

    def _score_market_risk(self, holdings: pd.DataFrame) -> float:
        """Score market risk."""
        # High-risk sectors
        risky_sectors = ['Technology', 'Biotechnology', 'Cryptocurrency']
        risky_weight = holdings[holdings['sector'].isin(risky_sectors)]['weight'].sum()

        risk_score = min(10, risky_weight * 15)
        return risk_score

    def _score_liquidity_risk(self, holdings: pd.DataFrame) -> float:
        """Score liquidity risk."""
        if 'avg_volume' in holdings.columns:
            low_volume_weight = holdings[holdings['avg_volume'] < 100000]['weight'].sum()
            risk_score = min(10, low_volume_weight * 20)
            return risk_score
        else:
            return 3  # Default risk

    def _normalize_sharpe_ratio(self, sharpe_ratio: float) -> float:
        """Normalize Sharpe ratio to 0-100 scale."""
        # Sharpe > 2 is excellent (100)
        # Sharpe 1-2 is good (70-100)
        # Sharpe 0-1 is acceptable (40-70)
        # Sharpe < 0 is poor (0-40)

        if sharpe_ratio >= 2:
            return 100
        elif sharpe_ratio >= 1:
            return 70 + 30 * (sharpe_ratio - 1)
        elif sharpe_ratio >= 0:
            return 40 + 30 * sharpe_ratio
        else:
            return max(0, 40 + 40 * sharpe_ratio)

    def _calculate_beta(self, portfolio_returns: pd.Series, benchmark_returns: pd.Series) -> float:
        """Calculate portfolio beta."""
        covariance = portfolio_returns.cov(benchmark_returns)
        benchmark_variance = benchmark_returns.var()
        beta = covariance / benchmark_variance
        return beta

    def _calculate_alpha(
        self,
        portfolio_return: float,
        beta: float,
        benchmark_return: float
    ) -> float:
        """Calculate Jensen's alpha."""
        alpha = portfolio_return - (self.risk_free_rate + beta * (benchmark_return - self.risk_free_rate))
        return alpha

    def _generate_insights(
        self,
        holdings: pd.DataFrame,
        metrics: PortfolioMetrics,
        user_risk_tolerance: str
    ) -> List[Insight]:
        """Generate actionable insights based on portfolio analysis."""
        insights = []

        # Check sector concentration
        sector_weights = holdings.groupby('sector')['weight'].sum()
        max_sector = sector_weights.idxmax()
        max_sector_weight = sector_weights.max()

        if max_sector_weight > 0.35:
            insights.append(Insight(
                insight_id=f"conc_{max_sector}_{datetime.now().timestamp()}",
                insight_type="concentration_risk",
                title=f"High {max_sector} Sector Exposure",
                description=f"Your portfolio has {max_sector_weight*100:.1f}% exposure to {max_sector} stocks. "
                            f"Consider diversifying into other sectors to reduce concentration risk.",
                priority=1,
                actionable=True,
                action_items=[
                    {
                        "action": "reduce",
                        "sector": max_sector,
                        "target_weight": 0.30,
                        "current_weight": max_sector_weight
                    }
                ],
                impact_score=8.5
            ))

        # Check single stock concentration
        max_stock = holdings.loc[holdings['weight'].idxmax()]
        if max_stock['weight'] > 0.15:
            insights.append(Insight(
                insight_id=f"stock_conc_{max_stock['symbol']}_{datetime.now().timestamp()}",
                insight_type="stock_concentration",
                title=f"High Exposure to {max_stock['symbol']}",
                description=f"{max_stock['symbol']} represents {max_stock['weight']*100:.1f}% of your portfolio. "
                            f"Consider reducing position size to limit single-stock risk.",
                priority=2,
                actionable=True,
                action_items=[
                    {
                        "action": "reduce",
                        "symbol": max_stock['symbol'],
                        "target_weight": 0.10,
                        "current_weight": max_stock['weight']
                    }
                ],
                impact_score=7.0
            ))

        # Check Sharpe ratio
        if metrics.sharpe_ratio < 1.0:
            insights.append(Insight(
                insight_id=f"low_sharpe_{datetime.now().timestamp()}",
                insight_type="low_returns",
                title="Suboptimal Risk-Adjusted Returns",
                description=f"Your portfolio's Sharpe ratio ({metrics.sharpe_ratio:.2f}) is below 1.0, "
                            f"indicating poor risk-adjusted returns. Consider rebalancing for better efficiency.",
                priority=2,
                actionable=True,
                action_items=[
                    {
                        "action": "optimize",
                        "recommendation": "Consider adding high-quality dividend stocks or low-cost index ETFs"
                    }
                ],
                impact_score=6.5
            ))

        # Check volatility vs risk tolerance
        risk_tolerance_thresholds = {
            'conservative': 10,
            'moderate': 15,
            'balanced': 18,
            'growth': 22,
            'aggressive': 30
        }

        target_volatility = risk_tolerance_thresholds.get(user_risk_tolerance, 18)
        if metrics.volatility > target_volatility:
            insights.append(Insight(
                insight_id=f"high_vol_{datetime.now().timestamp()}",
                insight_type="high_volatility",
                title="Portfolio Volatility Exceeds Target",
                description=f"Your portfolio volatility ({metrics.volatility:.1f}%) exceeds your "
                            f"{user_risk_tolerance} risk tolerance target ({target_volatility}%). "
                            f"Consider adding bonds or defensive stocks.",
                priority=1,
                actionable=True,
                action_items=[
                    {
                        "action": "add",
                        "asset_class": "bond",
                        "target_allocation": 0.15
                    }
                ],
                impact_score=7.5
            ))

        # Check diversification
        if metrics.diversification_score < 60:
            insights.append(Insight(
                insight_id=f"low_div_{datetime.now().timestamp()}",
                insight_type="low_diversification",
                title="Insufficient Diversification",
                description=f"Your diversification score ({metrics.diversification_score:.0f}) is low. "
                            f"Consider adding more holdings across different sectors.",
                priority=1,
                actionable=True,
                action_items=[
                    {
                        "action": "diversify",
                        "recommendation": "Add 3-5 holdings in underrepresented sectors"
                    }
                ],
                impact_score=8.0
            ))

        # Positive insights
        if metrics.sharpe_ratio > 1.5:
            insights.append(Insight(
                insight_id=f"good_sharpe_{datetime.now().timestamp()}",
                insight_type="good_performance",
                title="Strong Risk-Adjusted Performance",
                description=f"Your portfolio's Sharpe ratio ({metrics.sharpe_ratio:.2f}) indicates "
                            f"excellent risk-adjusted returns. Keep up the good work!",
                priority=3,
                actionable=False,
                action_items=[],
                impact_score=9.0
            ))

        return insights


def calculate_herfindahl_index(weights: pd.Series) -> float:
    """
    Calculate Herfindahl-Hirschman Index (HHI).
    Higher values indicate more concentration.
    """
    return (weights ** 2).sum()


def calculate_portfolio_var(
    returns: pd.Series,
    confidence_level: float = 0.95
) -> float:
    """
    Calculate Value at Risk (VaR) at given confidence level.
    """
    return returns.quantile(1 - confidence_level)


def calculate_max_drawdown(portfolio_values: pd.Series) -> float:
    """
    Calculate maximum drawdown.
    """
    cumulative_returns = (1 + portfolio_values).cumprod()
    running_max = cumulative_returns.cummax()
    drawdown = (cumulative_returns - running_max) / running_max
    return drawdown.min()
