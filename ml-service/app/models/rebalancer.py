"""
Portfolio Rebalancing Engine

Detects portfolio imbalances and suggests optimal rebalancing actions
using mathematical optimization.
"""

import numpy as np
import pandas as pd
from typing import Dict, List, Optional, Tuple
from dataclasses import dataclass
from datetime import datetime, timedelta
from scipy.optimize import minimize


@dataclass
class RebalancingAction:
    action: str  # 'buy', 'sell', 'hold'
    symbol: str
    current_value: float
    suggested_value: float
    difference: float
    shares: int
    reason: str


@dataclass
class RebalancingSuggestion:
    suggestion_id: str
    reason: str
    expected_improvement: float
    actions: List[RebalancingAction]
    impact_analysis: Dict
    estimated_costs: float
    tax_impact: float


class PortfolioRebalancer:
    """
    Portfolio rebalancing optimization engine.
    """

    def __init__(
        self,
        max_sector_weight: float = 0.35,
        max_stock_weight: float = 0.15,
        min_transaction_size: float = 100.0,
        transaction_cost_pct: float = 0.001
    ):
        self.max_sector_weight = max_sector_weight
        self.max_stock_weight = max_stock_weight
        self.min_transaction_size = min_transaction_size
        self.transaction_cost_pct = transaction_cost_pct

    def suggest_rebalancing(
        self,
        portfolio: pd.DataFrame,
        target_allocation: Dict[str, float],
        user_constraints: Optional[Dict] = None
    ) -> Optional[RebalancingSuggestion]:
        """
        Analyze portfolio and suggest rebalancing if needed.

        Args:
            portfolio: DataFrame with columns [symbol, sector, current_value, shares, current_price]
            target_allocation: Dict with target sector allocations
            user_constraints: Optional user-specific constraints

        Returns:
            RebalancingSuggestion or None if no rebalancing needed
        """
        total_value = portfolio['current_value'].sum()

        # Calculate current allocation
        current_allocation = self._calculate_allocation(portfolio)

        # Check if rebalancing is needed
        triggers = self._check_rebalancing_triggers(
            portfolio,
            current_allocation,
            target_allocation
        )

        if not triggers:
            return None  # No rebalancing needed

        # Generate optimal rebalancing actions
        actions = self._optimize_rebalancing(
            portfolio,
            current_allocation,
            target_allocation,
            user_constraints
        )

        if not actions:
            return None

        # Calculate impact
        impact_analysis = self._analyze_impact(
            portfolio,
            actions,
            current_allocation,
            target_allocation
        )

        # Calculate costs
        estimated_costs = self._calculate_costs(actions)
        tax_impact = self._calculate_tax_impact(portfolio, actions)

        # Calculate expected improvement
        expected_improvement = self._calculate_improvement(impact_analysis)

        return RebalancingSuggestion(
            suggestion_id=f"rebal_{datetime.now().timestamp()}",
            reason=self._generate_reason(triggers),
            expected_improvement=round(expected_improvement, 2),
            actions=actions,
            impact_analysis=impact_analysis,
            estimated_costs=round(estimated_costs, 2),
            tax_impact=round(tax_impact, 2)
        )

    def _calculate_allocation(self, portfolio: pd.DataFrame) -> Dict:
        """Calculate current portfolio allocation."""
        total_value = portfolio['current_value'].sum()

        # Sector allocation
        sector_allocation = portfolio.groupby('sector')['current_value'].sum() / total_value

        # Stock allocation
        stock_allocation = portfolio.set_index('symbol')['current_value'] / total_value

        # Asset class allocation
        asset_allocation = portfolio.groupby('asset_class')['current_value'].sum() / total_value

        return {
            'sector': sector_allocation.to_dict(),
            'stock': stock_allocation.to_dict(),
            'asset_class': asset_allocation.to_dict()
        }

    def _check_rebalancing_triggers(
        self,
        portfolio: pd.DataFrame,
        current_allocation: Dict,
        target_allocation: Dict
    ) -> List[str]:
        """Check if portfolio needs rebalancing."""
        triggers = []

        # Check sector concentration
        sector_weights = current_allocation['sector']
        for sector, weight in sector_weights.items():
            if weight > self.max_sector_weight:
                triggers.append(f"sector_concentration_{sector}")

        # Check single stock concentration
        stock_weights = current_allocation['stock']
        for symbol, weight in stock_weights.items():
            if weight > self.max_stock_weight:
                triggers.append(f"stock_concentration_{symbol}")

        # Check drift from target
        for sector, target_weight in target_allocation.items():
            current_weight = sector_weights.get(sector, 0)
            drift = abs(current_weight - target_weight)
            if drift > 0.10:  # 10% drift threshold
                triggers.append(f"drift_{sector}")

        return triggers

    def _optimize_rebalancing(
        self,
        portfolio: pd.DataFrame,
        current_allocation: Dict,
        target_allocation: Dict,
        user_constraints: Optional[Dict]
    ) -> List[RebalancingAction]:
        """
        Optimize rebalancing actions using mathematical optimization.
        """
        total_value = portfolio['current_value'].sum()
        n_holdings = len(portfolio)

        # Current weights
        current_weights = portfolio['current_value'].values / total_value

        # Map target sector allocation to stock-level targets
        target_weights = self._map_target_weights(
            portfolio,
            target_allocation,
            total_value
        )

        # Optimization objective: minimize tracking error + transaction costs
        def objective(new_weights):
            # Tracking error
            tracking_error = np.sum((new_weights - target_weights) ** 2)

            # Transaction costs
            trades = np.abs(new_weights - current_weights) * total_value
            costs = np.sum(trades * self.transaction_cost_pct)

            return tracking_error * 1000 + costs

        # Constraints
        constraints = [
            # Weights sum to 1
            {'type': 'eq', 'fun': lambda w: np.sum(w) - 1.0}
        ]

        # Sector constraints
        for sector in target_allocation.keys():
            sector_mask = portfolio['sector'] == sector

            def sector_constraint(w, mask=sector_mask, max_w=self.max_sector_weight):
                return max_w - np.sum(w[mask])

            constraints.append({'type': 'ineq', 'fun': sector_constraint})

        # Stock-level constraints
        bounds = [(0, self.max_stock_weight) for _ in range(n_holdings)]

        # Initial guess
        x0 = current_weights

        # Optimize
        result = minimize(
            objective,
            x0,
            method='SLSQP',
            bounds=bounds,
            constraints=constraints,
            options={'maxiter': 1000}
        )

        if not result.success:
            return []

        # Generate actions from optimal weights
        optimal_weights = result.x
        actions = self._generate_actions(
            portfolio,
            current_weights,
            optimal_weights,
            total_value
        )

        return actions

    def _map_target_weights(
        self,
        portfolio: pd.DataFrame,
        target_allocation: Dict,
        total_value: float
    ) -> np.ndarray:
        """
        Map sector-level target allocation to stock-level weights.
        """
        target_weights = np.zeros(len(portfolio))

        for sector, target_sector_weight in target_allocation.items():
            sector_holdings = portfolio[portfolio['sector'] == sector]

            if len(sector_holdings) == 0:
                continue

            # Distribute sector weight equally among stocks in sector
            # (More sophisticated: weight by market cap or quality score)
            per_stock_weight = target_sector_weight / len(sector_holdings)

            sector_indices = portfolio[portfolio['sector'] == sector].index
            target_weights[sector_indices] = per_stock_weight

        # Normalize
        if target_weights.sum() > 0:
            target_weights = target_weights / target_weights.sum()

        return target_weights

    def _generate_actions(
        self,
        portfolio: pd.DataFrame,
        current_weights: np.ndarray,
        optimal_weights: np.ndarray,
        total_value: float
    ) -> List[RebalancingAction]:
        """Generate rebalancing actions from weight changes."""
        actions = []

        for i, row in portfolio.iterrows():
            current_value = current_weights[i] * total_value
            optimal_value = optimal_weights[i] * total_value
            difference = optimal_value - current_value

            # Skip if change is too small
            if abs(difference) < self.min_transaction_size:
                continue

            action_type = 'buy' if difference > 0 else 'sell'
            shares = int(abs(difference) / row['current_price'])

            # Determine reason
            if row['sector'] in ['Technology'] and difference < 0:
                reason = f"Reduce {row['sector']} sector concentration"
            elif difference > 0:
                reason = f"Increase {row['sector']} sector exposure"
            else:
                reason = f"Reduce {row['sector']} sector exposure"

            actions.append(RebalancingAction(
                action=action_type,
                symbol=row['symbol'],
                current_value=round(current_value, 2),
                suggested_value=round(optimal_value, 2),
                difference=round(difference, 2),
                shares=shares,
                reason=reason
            ))

        return actions

    def _analyze_impact(
        self,
        portfolio: pd.DataFrame,
        actions: List[RebalancingAction],
        current_allocation: Dict,
        target_allocation: Dict
    ) -> Dict:
        """Analyze impact of rebalancing."""
        # Calculate new allocation after rebalancing
        total_value = portfolio['current_value'].sum()
        new_sector_values = current_allocation['sector'].copy()

        for action in actions:
            stock_row = portfolio[portfolio['symbol'] == action.symbol].iloc[0]
            sector = stock_row['sector']

            current_sector_value = new_sector_values.get(sector, 0) * total_value
            new_sector_value = current_sector_value + action.difference
            new_sector_values[sector] = new_sector_value / total_value

        # Calculate improvements
        current_drift = sum(
            abs(current_allocation['sector'].get(s, 0) - target_allocation.get(s, 0))
            for s in target_allocation.keys()
        )

        new_drift = sum(
            abs(new_sector_values.get(s, 0) - target_allocation.get(s, 0))
            for s in target_allocation.keys()
        )

        drift_reduction = current_drift - new_drift

        # Risk reduction (simplified)
        risk_reduction = self._calculate_risk_reduction(
            current_allocation,
            new_sector_values
        )

        return {
            'current_allocation': {
                k: round(v * 100, 2) for k, v in current_allocation['sector'].items()
            },
            'new_allocation': {
                k: round(v * 100, 2) for k, v in new_sector_values.items()
            },
            'target_allocation': {
                k: round(v * 100, 2) for k, v in target_allocation.items()
            },
            'drift_reduction': round(drift_reduction * 100, 2),
            'risk_reduction': round(risk_reduction, 2),
            'diversification_improvement': round(drift_reduction * 50, 2)
        }

    def _calculate_risk_reduction(
        self,
        current_allocation: Dict,
        new_allocation: Dict
    ) -> float:
        """Calculate risk reduction from rebalancing."""
        # Current concentration risk (HHI)
        current_hhi = sum(
            w ** 2 for w in current_allocation['sector'].values()
        )

        new_hhi = sum(
            w ** 2 for w in new_allocation.values()
        )

        # Risk reduction (percentage)
        risk_reduction = (current_hhi - new_hhi) / current_hhi * 100 if current_hhi > 0 else 0

        return risk_reduction

    def _calculate_costs(self, actions: List[RebalancingAction]) -> float:
        """Calculate transaction costs."""
        total_traded = sum(abs(action.difference) for action in actions)
        costs = total_traded * self.transaction_cost_pct
        return costs

    def _calculate_tax_impact(
        self,
        portfolio: pd.DataFrame,
        actions: List[RebalancingAction]
    ) -> float:
        """
        Calculate estimated tax impact.

        Simplified calculation. In production, would consider:
        - Short-term vs long-term capital gains
        - Tax-loss harvesting opportunities
        - User's tax bracket
        """
        tax_impact = 0

        for action in actions:
            if action.action == 'sell':
                stock = portfolio[portfolio['symbol'] == action.symbol].iloc[0]

                # Assume average cost basis
                avg_cost = stock.get('avg_buy_price', stock['current_price'] * 0.8)
                current_price = stock['current_price']

                # Capital gain/loss
                gain = (current_price - avg_cost) * action.shares

                if gain > 0:
                    # Assume 20% capital gains tax
                    tax_impact += gain * 0.20
                else:
                    # Tax loss can offset gains
                    tax_impact += gain * 0.20  # Negative

        return tax_impact

    def _calculate_improvement(self, impact_analysis: Dict) -> float:
        """Calculate overall improvement score."""
        improvement = (
            impact_analysis['drift_reduction'] * 0.5 +
            impact_analysis['risk_reduction'] * 0.3 +
            impact_analysis['diversification_improvement'] * 0.2
        )
        return improvement

    def _generate_reason(self, triggers: List[str]) -> str:
        """Generate human-readable reason for rebalancing."""
        if any('sector_concentration' in t for t in triggers):
            sectors = [t.split('_')[-1] for t in triggers if 'sector_concentration' in t]
            return f"High concentration in {', '.join(sectors)} sector(s)"
        elif any('stock_concentration' in t for t in triggers):
            stocks = [t.split('_')[-1] for t in triggers if 'stock_concentration' in t]
            return f"High concentration in {', '.join(stocks)} stock(s)"
        elif any('drift' in t for t in triggers):
            return "Portfolio has drifted from target allocation"
        else:
            return "Periodic rebalancing recommended"


def calculate_optimal_portfolio(
    expected_returns: np.ndarray,
    cov_matrix: np.ndarray,
    risk_free_rate: float = 0.045
) -> np.ndarray:
    """
    Calculate optimal portfolio weights using Mean-Variance Optimization.

    Maximizes Sharpe Ratio.
    """
    n_assets = len(expected_returns)

    def objective(weights):
        portfolio_return = np.dot(weights, expected_returns)
        portfolio_std = np.sqrt(np.dot(weights.T, np.dot(cov_matrix, weights)))
        sharpe_ratio = (portfolio_return - risk_free_rate) / portfolio_std
        return -sharpe_ratio  # Minimize negative Sharpe

    constraints = [
        {'type': 'eq', 'fun': lambda w: np.sum(w) - 1.0}  # Weights sum to 1
    ]

    bounds = tuple((0, 1) for _ in range(n_assets))

    result = minimize(
        objective,
        x0=np.array([1.0 / n_assets] * n_assets),
        method='SLSQP',
        bounds=bounds,
        constraints=constraints
    )

    if result.success:
        return result.x
    else:
        return np.array([1.0 / n_assets] * n_assets)  # Equal weight fallback
