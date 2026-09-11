-- Initialize databases for SpendWise microservices
CREATE DATABASE user_db;
CREATE DATABASE spending_db;
CREATE DATABASE rewards_db;

GRANT ALL PRIVILEGES ON DATABASE user_db TO spendwise;
GRANT ALL PRIVILEGES ON DATABASE spending_db TO spendwise;
GRANT ALL PRIVILEGES ON DATABASE rewards_db TO spendwise;
