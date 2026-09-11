CREATE TABLE IF NOT EXISTS user_rewards (
    user_id BIGINT PRIMARY KEY,
    vitality_points INT DEFAULT 0,
    tier VARCHAR(50) DEFAULT 'Diamond',
    next_tier_points INT DEFAULT 20000,
    cashback_earned NUMERIC(12, 2) DEFAULT 0.00
);

CREATE TABLE IF NOT EXISTS reward_vouchers (
    id VARCHAR(64) PRIMARY KEY,
    partner VARCHAR(100) NOT NULL,
    title VARCHAR(255) NOT NULL,
    cost_points INT NOT NULL,
    code VARCHAR(50) NOT NULL,
    is_redeemed BOOLEAN DEFAULT FALSE,
    redeemed_by_user_id BIGINT
);

CREATE TABLE IF NOT EXISTS challenges (
    id VARCHAR(64) PRIMARY KEY,
    user_id BIGINT,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    reward_points INT NOT NULL,
    progress INT DEFAULT 0,
    expires_days INT DEFAULT 7,
    completed BOOLEAN DEFAULT FALSE,
    icon VARCHAR(50) DEFAULT 'apple'
);
