-- ============================================================================
-- AI Investment Dashboard - PostgreSQL Database Schema
-- ============================================================================

-- Extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "timescaledb";

-- ============================================================================
-- 1. USER MANAGEMENT
-- ============================================================================

CREATE TYPE user_role AS ENUM ('free', 'premium', 'enterprise', 'admin');
CREATE TYPE subscription_status AS ENUM ('active', 'cancelled', 'expired', 'trial');

CREATE TABLE users (
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255),
    full_name VARCHAR(255),
    phone VARCHAR(50),
    role user_role DEFAULT 'free',
    email_verified BOOLEAN DEFAULT FALSE,
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret VARCHAR(255),
    avatar_url TEXT,
    timezone VARCHAR(50) DEFAULT 'UTC',
    currency VARCHAR(3) DEFAULT 'USD',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE user_sessions (
    session_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    refresh_token VARCHAR(500) UNIQUE NOT NULL,
    ip_address INET,
    user_agent TEXT,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    revoked BOOLEAN DEFAULT FALSE
);

CREATE TABLE subscriptions (
    subscription_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    plan_name VARCHAR(50) NOT NULL,
    status subscription_status DEFAULT 'active',
    start_date DATE NOT NULL,
    end_date DATE,
    price DECIMAL(10, 2),
    payment_provider VARCHAR(50),
    payment_provider_id VARCHAR(255),
    auto_renew BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- 2. PORTFOLIO MANAGEMENT
-- ============================================================================

CREATE TYPE portfolio_type AS ENUM ('taxable', 'ira', 'roth_ira', '401k', 'custom');
CREATE TYPE risk_tolerance AS ENUM ('conservative', 'moderate', 'balanced', 'growth', 'aggressive');

CREATE TABLE portfolios (
    portfolio_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    portfolio_name VARCHAR(255) NOT NULL,
    portfolio_type portfolio_type DEFAULT 'taxable',
    risk_tolerance risk_tolerance DEFAULT 'balanced',
    description TEXT,
    initial_value DECIMAL(15, 2) DEFAULT 0,
    current_value DECIMAL(15, 2) DEFAULT 0,
    total_invested DECIMAL(15, 2) DEFAULT 0,
    total_profit_loss DECIMAL(15, 2) DEFAULT 0,
    total_profit_loss_pct DECIMAL(8, 4) DEFAULT 0,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TYPE asset_class AS ENUM ('stock', 'etf', 'mutual_fund', 'crypto', 'bond', 'commodity', 'cash');
CREATE TYPE holding_status AS ENUM ('active', 'sold', 'partial');

CREATE TABLE holdings (
    holding_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    portfolio_id UUID REFERENCES portfolios(portfolio_id) ON DELETE CASCADE,
    symbol VARCHAR(20) NOT NULL,
    asset_class asset_class NOT NULL,
    quantity DECIMAL(18, 8) NOT NULL,
    average_buy_price DECIMAL(15, 4) NOT NULL,
    current_price DECIMAL(15, 4),
    total_invested DECIMAL(15, 2),
    current_value DECIMAL(15, 2),
    profit_loss DECIMAL(15, 2),
    profit_loss_pct DECIMAL(8, 4),
    day_change DECIMAL(15, 2),
    day_change_pct DECIMAL(8, 4),
    status holding_status DEFAULT 'active',
    first_purchase_date DATE,
    last_purchase_date DATE,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- 3. TRANSACTIONS
-- ============================================================================

CREATE TYPE transaction_type AS ENUM ('buy', 'sell', 'dividend', 'interest', 'deposit', 'withdrawal', 'fee', 'split', 'transfer');

CREATE TABLE transactions (
    transaction_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    portfolio_id UUID REFERENCES portfolios(portfolio_id) ON DELETE CASCADE,
    holding_id UUID REFERENCES holdings(holding_id),
    transaction_type transaction_type NOT NULL,
    symbol VARCHAR(20),
    quantity DECIMAL(18, 8),
    price DECIMAL(15, 4),
    total_amount DECIMAL(15, 2) NOT NULL,
    fees DECIMAL(10, 2) DEFAULT 0,
    tax DECIMAL(10, 2) DEFAULT 0,
    transaction_date DATE NOT NULL,
    settlement_date DATE,
    broker VARCHAR(100),
    order_id VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- 4. MARKET DATA (TimescaleDB)
-- ============================================================================

CREATE TABLE market_data (
    time TIMESTAMPTZ NOT NULL,
    symbol VARCHAR(20) NOT NULL,
    asset_class asset_class NOT NULL,
    open DECIMAL(15, 4),
    high DECIMAL(15, 4),
    low DECIMAL(15, 4),
    close DECIMAL(15, 4),
    volume BIGINT,
    vwap DECIMAL(15, 4),
    PRIMARY KEY (time, symbol)
);

SELECT create_hypertable('market_data', 'time');

CREATE TABLE asset_info (
    symbol VARCHAR(20) PRIMARY KEY,
    asset_class asset_class NOT NULL,
    name VARCHAR(255) NOT NULL,
    exchange VARCHAR(50),
    sector VARCHAR(100),
    industry VARCHAR(100),
    country VARCHAR(50),
    market_cap BIGINT,
    description TEXT,
    website VARCHAR(255),
    ceo VARCHAR(255),
    employees INTEGER,
    ipo_date DATE,
    is_active BOOLEAN DEFAULT TRUE,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE financial_metrics (
    metric_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    symbol VARCHAR(20) REFERENCES asset_info(symbol),
    report_date DATE NOT NULL,
    period VARCHAR(10),
    revenue DECIMAL(20, 2),
    net_income DECIMAL(20, 2),
    eps DECIMAL(10, 4),
    pe_ratio DECIMAL(10, 4),
    pb_ratio DECIMAL(10, 4),
    dividend_yield DECIMAL(8, 4),
    roe DECIMAL(8, 4),
    roa DECIMAL(8, 4),
    debt_to_equity DECIMAL(10, 4),
    current_ratio DECIMAL(10, 4),
    quick_ratio DECIMAL(10, 4),
    gross_margin DECIMAL(8, 4),
    operating_margin DECIMAL(8, 4),
    net_margin DECIMAL(8, 4),
    revenue_growth DECIMAL(8, 4),
    earnings_growth DECIMAL(8, 4),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- 5. TECHNICAL INDICATORS (TimescaleDB)
-- ============================================================================

CREATE TABLE technical_indicators (
    time TIMESTAMPTZ NOT NULL,
    symbol VARCHAR(20) NOT NULL,
    sma_20 DECIMAL(15, 4),
    sma_50 DECIMAL(15, 4),
    sma_200 DECIMAL(15, 4),
    ema_12 DECIMAL(15, 4),
    ema_26 DECIMAL(15, 4),
    rsi_14 DECIMAL(8, 4),
    macd DECIMAL(15, 4),
    macd_signal DECIMAL(15, 4),
    macd_histogram DECIMAL(15, 4),
    bollinger_upper DECIMAL(15, 4),
    bollinger_middle DECIMAL(15, 4),
    bollinger_lower DECIMAL(15, 4),
    stochastic_k DECIMAL(8, 4),
    stochastic_d DECIMAL(8, 4),
    adx DECIMAL(8, 4),
    atr DECIMAL(15, 4),
    obv BIGINT,
    PRIMARY KEY (time, symbol)
);

SELECT create_hypertable('technical_indicators', 'time');

-- ============================================================================
-- 6. AI PREDICTIONS & INSIGHTS (TimescaleDB)
-- ============================================================================

CREATE TYPE prediction_timeframe AS ENUM ('1d', '1w', '1m', '3m', '6m', '1y');
CREATE TYPE prediction_signal AS ENUM ('strong_buy', 'buy', 'neutral', 'sell', 'strong_sell');

CREATE TABLE ai_predictions (
    prediction_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    symbol VARCHAR(20) NOT NULL,
    prediction_date TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    timeframe prediction_timeframe NOT NULL,
    signal prediction_signal NOT NULL,
    predicted_price DECIMAL(15, 4),
    confidence_score DECIMAL(5, 4),
    target_price DECIMAL(15, 4),
    stop_loss DECIMAL(15, 4),
    model_version VARCHAR(50),
    model_name VARCHAR(100),
    features JSONB,
    reasoning TEXT
);

CREATE INDEX idx_predictions_symbol_date ON ai_predictions(symbol, prediction_date DESC);

CREATE TABLE ai_portfolio_insights (
    insight_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    portfolio_id UUID REFERENCES portfolios(portfolio_id) ON DELETE CASCADE,
    insight_date TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    insight_type VARCHAR(50) NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    priority INTEGER DEFAULT 3,
    actionable BOOLEAN DEFAULT TRUE,
    action_items JSONB,
    impact_score DECIMAL(5, 2),
    is_read BOOLEAN DEFAULT FALSE,
    dismissed BOOLEAN DEFAULT FALSE
);

CREATE TABLE ai_stock_scores (
    score_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    symbol VARCHAR(20) NOT NULL,
    score_date DATE DEFAULT CURRENT_DATE,
    total_score DECIMAL(5, 2) NOT NULL,
    fundamental_score DECIMAL(5, 2),
    growth_score DECIMAL(5, 2),
    technical_score DECIMAL(5, 2),
    momentum_score DECIMAL(5, 2),
    risk_score DECIMAL(5, 2),
    value_score DECIMAL(5, 2),
    quality_score DECIMAL(5, 2),
    sentiment_score DECIMAL(5, 2),
    rating VARCHAR(10),
    explanation JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(symbol, score_date)
);

-- ============================================================================
-- 7. WATCHLIST
-- ============================================================================

CREATE TABLE watchlists (
    watchlist_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    watchlist_name VARCHAR(255) NOT NULL,
    description TEXT,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE watchlist_items (
    item_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    watchlist_id UUID REFERENCES watchlists(watchlist_id) ON DELETE CASCADE,
    symbol VARCHAR(20) NOT NULL,
    added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    target_price DECIMAL(15, 4),
    notes TEXT,
    UNIQUE(watchlist_id, symbol)
);

CREATE TYPE alert_condition AS ENUM ('price_above', 'price_below', 'percent_change', 'volume_spike', 'rsi_oversold', 'rsi_overbought');
CREATE TYPE alert_status AS ENUM ('active', 'triggered', 'disabled');

CREATE TABLE price_alerts (
    alert_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    symbol VARCHAR(20) NOT NULL,
    condition alert_condition NOT NULL,
    threshold_value DECIMAL(15, 4) NOT NULL,
    status alert_status DEFAULT 'active',
    notify_email BOOLEAN DEFAULT TRUE,
    notify_push BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    triggered_at TIMESTAMP
);

-- ============================================================================
-- 8. GOAL-BASED INVESTING
-- ============================================================================

CREATE TYPE goal_type AS ENUM ('retirement', 'house', 'education', 'emergency_fund', 'wealth_growth', 'custom');
CREATE TYPE goal_status AS ENUM ('active', 'achieved', 'paused', 'cancelled');

CREATE TABLE investment_goals (
    goal_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
    portfolio_id UUID REFERENCES portfolios(portfolio_id),
    goal_name VARCHAR(255) NOT NULL,
    goal_type goal_type NOT NULL,
    target_amount DECIMAL(15, 2) NOT NULL,
    current_amount DECIMAL(15, 2) DEFAULT 0,
    monthly_contribution DECIMAL(10, 2),
    target_date DATE NOT NULL,
    expected_return_rate DECIMAL(5, 4),
    risk_tolerance risk_tolerance,
    status goal_status DEFAULT 'active',
    probability_of_success DECIMAL(5, 2),
    recommended_monthly_investment DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- 9. OPTIONS TRADING
-- ============================================================================

CREATE TYPE option_type AS ENUM ('call', 'put');

CREATE TABLE options_data (
    option_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    symbol VARCHAR(20) NOT NULL,
    option_type option_type NOT NULL,
    strike_price DECIMAL(15, 4) NOT NULL,
    expiration_date DATE NOT NULL,
    last_price DECIMAL(15, 4),
    bid DECIMAL(15, 4),
    ask DECIMAL(15, 4),
    volume INTEGER,
    open_interest INTEGER,
    implied_volatility DECIMAL(8, 4),
    delta DECIMAL(8, 6),
    gamma DECIMAL(8, 6),
    theta DECIMAL(8, 6),
    vega DECIMAL(8, 6),
    rho DECIMAL(8, 6),
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(symbol, option_type, strike_price, expiration_date)
);

CREATE TABLE unusual_options_activity (
    activity_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    symbol VARCHAR(20) NOT NULL,
    option_type option_type NOT NULL,
    strike_price DECIMAL(15, 4),
    expiration_date DATE,
    volume INTEGER,
    open_interest INTEGER,
    volume_oi_ratio DECIMAL(10, 4),
    premium DECIMAL(15, 2),
    detected_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    sentiment VARCHAR(20)
);

-- ============================================================================
-- 10. MARKET SENTIMENT & NEWS
-- ============================================================================

CREATE TYPE sentiment_type AS ENUM ('very_positive', 'positive', 'neutral', 'negative', 'very_negative');

CREATE TABLE news_articles (
    article_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(500) NOT NULL,
    description TEXT,
    url TEXT UNIQUE NOT NULL,
    source VARCHAR(100),
    author VARCHAR(255),
    published_at TIMESTAMP NOT NULL,
    symbols VARCHAR(20)[],
    sentiment sentiment_type,
    sentiment_score DECIMAL(5, 4),
    impact_score DECIMAL(5, 2),
    category VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_news_published_at ON news_articles(published_at DESC);
CREATE INDEX idx_news_symbols ON news_articles USING GIN (symbols);

-- ============================================================================
-- 11. PORTFOLIO SNAPSHOTS (TimescaleDB)
-- ============================================================================

CREATE TABLE portfolio_snapshots (
    snapshot_id UUID DEFAULT uuid_generate_v4(),
    portfolio_id UUID REFERENCES portfolios(portfolio_id) ON DELETE CASCADE,
    snapshot_time TIMESTAMPTZ NOT NULL,
    total_value DECIMAL(15, 2),
    total_invested DECIMAL(15, 2),
    profit_loss DECIMAL(15, 2),
    profit_loss_pct DECIMAL(8, 4),
    day_change DECIMAL(15, 2),
    day_change_pct DECIMAL(8, 4),
    holdings_data JSONB,
    allocation_data JSONB,
    PRIMARY KEY (portfolio_id, snapshot_time)
);

SELECT create_hypertable('portfolio_snapshots', 'snapshot_time');

-- ============================================================================
-- 12. REBALANCING
-- ============================================================================

CREATE TYPE rebalance_status AS ENUM ('pending', 'approved', 'executed', 'rejected', 'cancelled');

CREATE TABLE rebalancing_suggestions (
    suggestion_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    portfolio_id UUID REFERENCES portfolios(portfolio_id) ON DELETE CASCADE,
    suggested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status rebalance_status DEFAULT 'pending',
    reason TEXT NOT NULL,
    expected_improvement DECIMAL(5, 2),
    actions JSONB NOT NULL,
    executed_at TIMESTAMP,
    notes TEXT
);

-- ============================================================================
-- 13. SYSTEM CONFIGURATION
-- ============================================================================

CREATE TABLE system_config (
    config_key VARCHAR(100) PRIMARY KEY,
    config_value JSONB NOT NULL,
    description TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE audit_log (
    log_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id),
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================================
-- INDEXES
-- ============================================================================

-- Users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_user_sessions_user_id ON user_sessions(user_id);
CREATE INDEX idx_user_sessions_expires_at ON user_sessions(expires_at);

-- Portfolios
CREATE INDEX idx_portfolios_user_id ON portfolios(user_id);
CREATE INDEX idx_holdings_portfolio_id ON holdings(portfolio_id);
CREATE INDEX idx_holdings_symbol ON holdings(symbol);
CREATE INDEX idx_transactions_portfolio_id ON transactions(portfolio_id);
CREATE INDEX idx_transactions_date ON transactions(transaction_date DESC);

-- Market Data
CREATE INDEX idx_market_data_symbol ON market_data(symbol, time DESC);
CREATE INDEX idx_asset_info_sector ON asset_info(sector);
CREATE INDEX idx_financial_metrics_symbol ON financial_metrics(symbol, report_date DESC);

-- Watchlists
CREATE INDEX idx_watchlists_user_id ON watchlists(user_id);
CREATE INDEX idx_watchlist_items_watchlist_id ON watchlist_items(watchlist_id);
CREATE INDEX idx_price_alerts_user_id ON price_alerts(user_id);
CREATE INDEX idx_price_alerts_status ON price_alerts(status);

-- Goals
CREATE INDEX idx_investment_goals_user_id ON investment_goals(user_id);
CREATE INDEX idx_investment_goals_status ON investment_goals(status);

-- Options
CREATE INDEX idx_options_symbol_expiry ON options_data(symbol, expiration_date);
CREATE INDEX idx_unusual_options_detected_at ON unusual_options_activity(detected_at DESC);

-- AI Insights
CREATE INDEX idx_ai_insights_portfolio_id ON ai_portfolio_insights(portfolio_id, insight_date DESC);

-- ============================================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================================

-- Update timestamp trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Apply update timestamp triggers
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_portfolios_updated_at BEFORE UPDATE ON portfolios
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_holdings_updated_at BEFORE UPDATE ON holdings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_goals_updated_at BEFORE UPDATE ON investment_goals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Calculate portfolio value function
CREATE OR REPLACE FUNCTION calculate_portfolio_value(p_portfolio_id UUID)
RETURNS TABLE (
    total_value DECIMAL,
    total_invested DECIMAL,
    profit_loss DECIMAL,
    profit_loss_pct DECIMAL
) AS $$
BEGIN
    RETURN QUERY
    SELECT
        SUM(current_value)::DECIMAL,
        SUM(total_invested)::DECIMAL,
        SUM(profit_loss)::DECIMAL,
        (SUM(profit_loss) / NULLIF(SUM(total_invested), 0) * 100)::DECIMAL
    FROM holdings
    WHERE portfolio_id = p_portfolio_id AND status = 'active';
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- INITIAL DATA
-- ============================================================================

-- Insert default system config
INSERT INTO system_config (config_key, config_value, description) VALUES
('market_data_refresh_interval', '{"seconds": 300}', 'Market data refresh interval'),
('ai_prediction_confidence_threshold', '{"value": 0.7}', 'Minimum confidence for AI predictions'),
('max_portfolio_concentration', '{"percent": 35}', 'Maximum sector concentration'),
('max_single_stock_weight', '{"percent": 15}', 'Maximum single stock weight'),
('default_risk_free_rate', '{"rate": 0.045}', 'Risk-free rate for calculations');

-- ============================================================================
-- VIEWS
-- ============================================================================

-- Portfolio summary view
CREATE VIEW portfolio_summary AS
SELECT
    p.portfolio_id,
    p.user_id,
    p.portfolio_name,
    p.risk_tolerance,
    COUNT(h.holding_id) as total_holdings,
    p.current_value,
    p.total_invested,
    p.total_profit_loss,
    p.total_profit_loss_pct,
    p.updated_at
FROM portfolios p
LEFT JOIN holdings h ON p.portfolio_id = h.portfolio_id AND h.status = 'active'
GROUP BY p.portfolio_id;

-- Top performing stocks view
CREATE VIEW top_performers AS
SELECT
    h.symbol,
    ai.name,
    h.profit_loss_pct,
    h.current_value,
    h.day_change_pct
FROM holdings h
JOIN asset_info ai ON h.symbol = ai.symbol
WHERE h.status = 'active' AND h.profit_loss_pct IS NOT NULL
ORDER BY h.profit_loss_pct DESC
LIMIT 50;

-- Portfolio allocation view
CREATE VIEW portfolio_allocation AS
SELECT
    h.portfolio_id,
    ai.sector,
    SUM(h.current_value) as sector_value,
    (SUM(h.current_value) / p.current_value * 100) as allocation_pct
FROM holdings h
JOIN asset_info ai ON h.symbol = ai.symbol
JOIN portfolios p ON h.portfolio_id = p.portfolio_id
WHERE h.status = 'active'
GROUP BY h.portfolio_id, ai.sector, p.current_value;
